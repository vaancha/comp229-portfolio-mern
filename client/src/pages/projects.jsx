import ResourceManager from "../components/ResourceManager";
import { useAuth } from "../context/AuthContext";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "firstname", label: "First Name", required: true },
  { name: "lastname", label: "Last Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "completion", label: "Completion Date", type: "date", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
];

function Projects() {
  const { isAdmin } = useAuth();
  return (
    <section className="page projects-page">
      <h1>Projects</h1>
      <p className="page-intro">
        {isAdmin ? "Admin: you can add, edit and delete projects." : "A few projects I've worked on recently."}
      </p>
      <ResourceManager endpoint="/api/projects" itemName="Project" fields={fields} />
    </section>
  );
}

export default Projects;
