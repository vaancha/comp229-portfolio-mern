import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import { useAuth } from "../context/AuthContext";

// Reusable list + form for one backend resource (projects, qualifications,
// contacts). Everyone sees the list (READ); only the admin sees the form and
// the Edit / Delete buttons (CREATE / UPDATE / DELETE).
//   endpoint  - e.g. "/api/projects"
//   fields    - [{ name, label, type, required }]
//   canCreate - show the "add" form to the admin (false for contact messages)
function ResourceManager({ endpoint, itemName, fields, canCreate = true }) {
  const { isAdmin } = useAuth();
  const emptyForm = Object.fromEntries(fields.map((f) => [f.name, ""]));

  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      setItems(await apiFetch(endpoint));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [endpoint]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  // Creates a new item, or updates the one being edited.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (editingId) {
        await apiFetch(`${endpoint}/${editingId}`, { method: "PUT", body: formData });
      } else {
        await apiFetch(endpoint, { method: "POST", body: formData });
      }
      resetForm();
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData(
      Object.fromEntries(
        fields.map((f) => [f.name, f.type === "date" ? String(item[f.name] || "").slice(0, 10) : item[f.name] || ""])
      )
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete this ${itemName}?`)) return;
    try {
      await apiFetch(`${endpoint}/${item._id}`, { method: "DELETE" });
      if (editingId === item._id) resetForm();
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const showValue = (field, item) =>
    field.type === "date" && item[field.name]
      ? new Date(item[field.name]).toLocaleDateString(undefined, { timeZone: "UTC" })
      : item[field.name];

  const showForm = isAdmin && (canCreate || editingId);

  return (
    <div>
      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? `Edit ${itemName}` : `Add ${itemName}`}</h2>
          <div className="form-grid">
            {fields.map((f) => (
              <div key={f.name} className={`form-row ${f.type === "textarea" ? "full" : ""}`}>
                <label htmlFor={f.name}>{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea id={f.name} name={f.name} rows="4" value={formData[f.name]} onChange={handleChange} required={f.required} />
                ) : (
                  <input id={f.name} name={f.name} type={f.type || "text"} value={formData[f.name]} onChange={handleChange} required={f.required} />
                )}
              </div>
            ))}
          </div>
          <div className="card-actions">
            <button type="submit" className="btn btn-primary">{editingId ? "Save Changes" : `Add ${itemName}`}</button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      )}

      {error && <p className="form-error" role="alert">{error}</p>}
      {loading && <p className="page-intro">Loading...</p>}
      {!loading && items.length === 0 && !error && <p className="page-intro">Nothing here yet.</p>}

      <div className="resource-grid">
        {items.map((item) => (
          <article key={item._id} className="resource-card">
            {fields.map((f, index) =>
              index === 0 && f.name === "title" ? (
                <h2 key={f.name}>{item.title}</h2>
              ) : item[f.name] ? (
                <p key={f.name}><strong>{f.label}:</strong> {showValue(f, item)}</p>
              ) : null
            )}
            {isAdmin && (
              <div className="card-actions">
                <button className="btn btn-small btn-secondary" onClick={() => handleEdit(item)}>Edit</button>
                <button className="btn btn-small btn-danger" onClick={() => handleDelete(item)}>Delete</button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default ResourceManager;
