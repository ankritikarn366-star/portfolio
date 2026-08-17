import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <h5>MY SKILLS</h5>

        <h2>Technologies I Work With</h2>

        <p>
          Passionate about building modern web applications, conducting
          research, solving real-world problems and continuously learning
          new technologies.
        </p>
      </div>

      <div className="skills-grid">

        <div className="skill-card">
          <h3>Frontend Development</h3>

          <p>
            Building responsive and interactive websites using modern web
            technologies.
          </p>

          <div className="skill-tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>React.js</h3>

          <p>
            Creating reusable components with clean architecture and
            responsive design.
          </p>

          <div className="skill-tags">
            <span>React</span>
            <span>Hooks</span>
            <span>Vite</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Artificial Intelligence</h3>

          <p>
            Exploring AI technologies and developing intelligent
            solutions for real-world applications.
          </p>

          <div className="skill-tags">
            <span>AI</span>
            <span>Research</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>UI / UX Design</h3>

          <p>
            Designing clean, modern and user-friendly digital
            experiences.
          </p>

          <div className="skill-tags">
            <span>Responsive</span>
            <span>Modern UI</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Research & Innovation</h3>

          <p>
            Publishing research papers, participating in hackathons and
            building impactful projects.
          </p>

          <div className="skill-tags">
            <span>IEEE</span>
            <span>Innovation</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Git & GitHub</h3>

          <p>
            Version control and collaborative software development using
            Git and GitHub.
          </p>

          <div className="skill-tags">
            <span>Git</span>
            <span>GitHub</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>SQL</h3>

          <p>
            Managing relational databases and writing efficient SQL
            queries.
          </p>

          <div className="skill-tags">
            <span>MySQL</span>
            <span>Database</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>Problem Solving</h3>

          <p>
            Applying logical thinking to solve challenging software
            problems efficiently.
          </p>

          <div className="skill-tags">
            <span>Logic</span>
            <span>DSA</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;