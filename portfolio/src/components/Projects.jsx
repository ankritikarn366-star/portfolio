import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-heading">
        <h5>MY PROJECTS</h5>
        <h2>Turning Ideas Into Reality</h2>
        <p>
          A collection of projects that showcase my passion for software
          development, artificial intelligence and solving real-world problems.
        </p>
      </div>

      <div className="projects-container">

        <div className="project-card">
          <h3>DocuSense</h3>

          <p>
            AI-powered Smart Document Assistant that extracts information,
            summarizes documents and improves document management using AI.
          </p>

          <div className="tech">
            <span>React</span>
            <span>AI</span>
            <span>OCR</span>
            <span>JavaScript</span>
          </div>

          <div className="buttons">
            <a href="#">GitHub</a>
            <a href="#">Live Demo</a>
          </div>
        </div>

        <div className="project-card">
          <h3>DrishtiSense</h3>

          <p>
            AI-powered smart glasses for visually impaired people with object
            detection, OCR, navigation assistance and voice feedback.
          </p>

          <div className="tech">
            <span>AI</span>
            <span>Raspberry Pi</span>
            <span>IoT</span>
            <span>Python</span>
          </div>

          <div className="buttons">
            <a href="#">Details</a>
          </div>
        </div>

        <div className="project-card">
          <h3>AYUSH Hospital Management System</h3>

          <p>
            A hospital management platform that manages appointments,
            patient records and healthcare services efficiently.
          </p>

          <div className="tech">
            <span>React</span>
            <span>SQL</span>
            <span>CSS</span>
          </div>

          <div className="buttons">
            <a href="#">GitHub</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Travel Guide Uttarakhand</h3>

          <p>
            A responsive tourism website helping users discover famous
            destinations, travel routes and tourist attractions.
          </p>

          <div className="tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <div className="buttons">
            <a href="#">GitHub</a>
            <a href="#">Website</a>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Projects;