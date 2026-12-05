import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">Welcome to my portfolio</p>
        <h1>Hi, I'm Vaancha Pandey.</h1>
        <p className="hero-subtitle">
          I'm a Software Engineering Technology (AI) student combining programming skills in Python, C#, and
          JavaScript with real business development and data analysis experience at an AI health-tech startup.
        </p>
        <blockquote className="mission-statement">
          "My mission is to bridge technical problem-solving with business impact — building software and
          data-driven insights that create real value."
        </blockquote>
        <p className="hero-subtitle">This site is now deployed on Render with MongoDB Atlas, and every merge to GitHub updates it automatically.</p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">Learn More About Me</Link>
          <Link to="/projects" className="btn btn-secondary">View My Projects</Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
