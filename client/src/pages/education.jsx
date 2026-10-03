const educationHistory = [
  {
    id: "edu-1",
    years: "Sept. 2025 - Present",
    credential: "Diploma, Software Engineering Technology - Artificial Intelligence",
    school: "Centennial College, Toronto, ON — GPA: 4.39/4.5",
    details: "Key courses: Linux/Unix OS, Database Concepts (SQL), AI Foundations, AI Systems Design, C# Programming, Java Programming, Python Programming, Web Application Development, Web Interface Design, Client-Side Development, Software Engineering Requirements.",
  },
];

function Education() {
  return (
    <section className="page education-page">
      <h1>Education</h1>
      <ol className="timeline">
        {educationHistory.map((entry) => (
          <li key={entry.id} className="timeline-item">
            <span className="timeline-years">{entry.years}</span>
            <h2>{entry.credential}</h2>
            <p className="timeline-school">{entry.school}</p>
            <p>{entry.details}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Education;