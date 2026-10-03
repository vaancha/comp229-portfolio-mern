const serviceList = [
  {
    id: "svc-1",
    title: "Web Development",
    description: "Building responsive websites and web apps with HTML, CSS, and JavaScript — including dynamic forms, interactive maps, and client-side validation.",
    icon: "https://placehold.co/80x80?text=Web",
  },
  {
    id: "svc-2",
    title: "Data Analysis & Dashboards",
    description: "Turning raw data into clear dashboards and reports in Excel and Google Sheets to track performance and support business decisions.",
    icon: "https://placehold.co/80x80?text=Data",
  },
  {
    id: "svc-3",
    title: "Database Design",
    description: "Designing and normalizing relational databases (ERDs, 1NF-3NF) and writing SQL queries for CRUD operations and aggregate reporting.",
    icon: "https://placehold.co/80x80?text=DB",
  },
  {
    id: "svc-4",
    title: "Business Development Support",
    description: "Building partnership models, revenue frameworks, pitch materials, and go-to-market strategy for early-stage teams.",
    icon: "https://placehold.co/80x80?text=BD",
  },
];

function Services() {
  return (
    <section className="page services-page">
      <h1>Services</h1>
      <p className="page-intro">Here's what I can help with.</p>
      <div className="services-grid">
        {serviceList.map((service) => (
          <div key={service.id} className="service-card">
            <img src={service.icon} alt="" aria-hidden="true" />
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;