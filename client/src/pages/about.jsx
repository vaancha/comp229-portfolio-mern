function About() {
  return (
    <section className="page about-page">
      <h1>About Me</h1>
      <div className="about-grid">
        <img className="headshot" src="https://placehold.co/320x320?text=Your+Photo" alt="Headshot of Vaancha Pandey" />
        <div className="about-text">
          <h2>Vaancha Pandey</h2>
          <p>
            I'm an analytical and driven Software Engineering Technology (AI) student at Centennial College,
            holding a 4.39/4.5 GPA. I combine programming skills in Python, C#, and JavaScript with hands-on
            business development, data analysis, and reporting experience at Aignosis, an AI health-tech
            startup, where I build partnership models, revenue frameworks, and dashboards that drive real
            business decisions. I'm strong in cross-functional collaboration, stakeholder communication, and
            solving problems under deadlines.
          </p>
          <a className="btn btn-primary" href="/resume/Vaancha-Pandey-Resume.pdf" target="_blank" rel="noopener noreferrer">
            Download My Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;