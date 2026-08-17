import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <h4>Who Am I?</h4>

      <h2>About Me</h2>

      <p>
        I'm <strong>Ankriti Karn</strong>, a Computer Science Engineering
        graduate with a passion for building modern web applications,
        exploring artificial intelligence, and creating technology that
        solves real-world problems.
      </p>

      <p>
        During my academic journey, I have worked on innovative projects,
        participated in hackathons, published research papers, and served
        in leadership positions within IEEE. These experiences have helped
        me strengthen my technical knowledge, teamwork, creativity, and
        problem-solving abilities.
      </p>

      <p>
        I enjoy learning emerging technologies and applying them to build
        impactful solutions. My interests extend beyond software development
        into AI, healthcare technology, accessibility, and research-driven
        innovation.
      </p>

      <p>
        I'm currently seeking opportunities where I can contribute, continue
        learning, and grow as a software engineer while creating products
        that make a meaningful difference.
      </p>

      <div className="stats">

        <div className="stat-card">
          <h3>8.0</h3>
          <p>CGPA</p>
        </div>

        <div className="stat-card">
          <h3>4+</h3>
          <p>Hackathons</p>
        </div>

        <div className="stat-card">
          <h3>7+</h3>
          <p>Research Papers</p>
        </div>

        <div className="stat-card">
          <h3>2</h3>
          <p>IEEE Leadership</p>
        </div>

      </div>

    </section>
  );
}

export default About;