import ResourceManager from "../components/ResourceManager";
import { useAuth } from "../context/AuthContext";

const fields = [
  { name: "title", label: "Qualification", required: true },
  { name: "firstname", label: "First Name", required: true },
  { name: "lastname", label: "Last Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "completion", label: "Completion Date", type: "date", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
];

function Education() {
  const { isAdmin } = useAuth();
  return (
    <section className="page education-page">
      <h1>Education</h1>
      <p className="page-intro">
        {isAdmin ? "Admin: you can add, edit and delete qualifications." : "My education and qualifications."}
      </p>
      <ResourceManager endpoint="/api/qualifications" itemName="Qualification" fields={fields} />
    </section>
  );
}

export default Education;
