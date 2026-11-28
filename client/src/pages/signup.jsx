import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (formData.password !== formData.confirm) {
      setError("Passwords do not match");
      return;
    }
    setSubmitting(true);
    try {
      await signup({ name: formData.name, email: formData.email, password: formData.password });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Sign Up</h1>
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password (min 6 characters)</label>
          <input id="password" name="password" type="password" minLength="6" value={formData.password} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label htmlFor="confirm">Confirm Password</label>
          <input id="confirm" name="confirm" type="password" value={formData.confirm} onChange={handleChange} required />
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? "Creating account..." : "Create Account"}</button>
        <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </section>
  );
}

export default SignUp;
