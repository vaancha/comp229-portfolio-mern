const projectList = [
  {
    id: "proj-1",
    title: "Pet Rescue & Adoption Platform (SRS)",
    role: "Co-author, 5-person team",
    description: "Co-authored a full Software Requirements Specification for a pet rescue and adoption platform, covering functional/non-functional requirements, a multi-role stakeholder model (adopters, shelters, veterinarians, volunteers, sponsors), UML class diagrams, CRC cards, and a swimlane activity diagram.",
    outcome: "Documented external interface requirements across web and mobile clients, including third-party integrations (Google Maps, PayPal, cloud storage).",
    image: "https://placehold.co/400x260?text=Pet+Rescue+SRS",
  },
  {
    id: "proj-2",
    title: "Computer Source Database System",
    role: "Collaborator, 4-person team",
    description: "Designed and normalized (1NF-3NF) a relational database for a computer components warehouse, producing an ERD covering 8+ entities with primary/foreign key relationships, plus business rules and use cases for inventory, purchase order, and shipment workflows.",
    outcome: "Wrote and tested 10+ Oracle SQL queries covering CRUD operations, multi-table joins, and aggregate reporting (monthly sales, top products, customer segmentation).",
    image: "https://placehold.co/400x260?text=Database+Design",
  },
  {
    id: "proj-3",
    title: "Saffron Spice - Restaurant Website",
    role: "Solo Developer",
    description: "Built a 9-page responsive restaurant website with HTML, CSS, and vanilla JavaScript, featuring a dropdown navigation menu and a dynamic order form that calculates subtotal, tax, and total in real time.",
    outcome: "Integrated Leaflet.js for an interactive map with live geolocation and route display, plus client-side form validation and state persistence via query strings, cookies, and localStorage.",
    image: "https://placehold.co/400x260?text=Saffron+Spice",
  },
];

function Projects() {
  return (
    <section className="page projects-page">
      <h1>Projects</h1>
      <p className="page-intro">A few projects I've worked on recently.</p>
      <div className="projects-grid">
        {projectList.map((project) => (
          <article key={project.id} className="project-card">
            <img src={project.image} alt={`Screenshot for ${project.title}`} />
            <div className="project-card-body">
              <h2>{project.title}</h2>
              <p className="project-role">{project.role}</p>
              <p>{project.description}</p>
              <p className="project-outcome"><strong>Outcome:</strong> {project.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;