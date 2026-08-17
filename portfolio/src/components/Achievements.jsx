import "./Achievements.css";

function Achievement() {
  return (
    <section className="achievement" id="achievement">

      <div className="achievement-heading">

        <h5>MY ACHIEVEMENTS</h5>

        <h2>Milestones & Recognition</h2>

        <p>
          Throughout my academic journey, I have actively participated in
          research, innovation, hackathons, and leadership activities that
          have shaped my technical and professional growth.
        </p>

      </div>

      <div className="achievement-container">

        <div className="achievement-card">

          <h3>4+</h3>

          <h4>Hackathons Won</h4>

          <p>
            Won multiple hackathons by developing innovative software
            solutions and collaborating effectively with teams.
          </p>

        </div>

        <div className="achievement-card">

          <h3>7+</h3>

          <h4>Research Papers</h4>

          <p>
            Published and presented research papers in national and
            international conferences on emerging technologies.
          </p>

        </div>

        <div className="achievement-card">

          <h3>₹3.5L+</h3>

          <h4>Innovation Grants</h4>

          <p>
            Received grants for innovative project development through
            hackathons and technical competitions.
          </p>

        </div>

        <div className="achievement-card">

          <h3>1</h3>

          <h4>Patent Published</h4>

          <p>
            Successfully published a patent for an innovative filtration
            system demonstrating creativity and research excellence.
          </p>

        </div>

        <div className="achievement-card">

          <h3>4+</h3>

          <h4>Leadership Roles</h4>

          <p>
            Served as Secretary, Chair, and Advisory Member in IEEE and
            Entrepreneurship Cell, leading technical initiatives.
          </p>

        </div>

        <div className="achievement-card">

          <h3>AI</h3>

          <h4>Innovation Projects</h4>

          <p>
            Built impactful AI-powered healthcare and accessibility
            solutions focused on solving real-world challenges.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Achievement;