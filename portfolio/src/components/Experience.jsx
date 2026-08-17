import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <h5>MY EXPERIENCE</h5>

        <h2>Leadership & Professional Journey</h2>

        <p>
          Throughout my academic journey, I have taken on leadership roles,
          contributed to technical communities, and gained industry experience
          through internships. These experiences have strengthened my technical,
          communication, and teamwork skills.
        </p>
      </div>

      <div className="timeline">

        {/* Secretary */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="date">2022 – 2023</span>

            <h3>Secretary</h3>

            <h4>IEEE Computer Society, Tula's Institute</h4>

            <p>
              Assisted in organizing technical workshops, coding competitions,
              seminars and student activities. Coordinated with team members,
              managed event planning and supported successful execution of
              society initiatives.
            </p>

          </div>
        </div>

        {/* Chair */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="date">2023 – 2025</span>

            <h3>Chair</h3>

            <h4>IEEE Computer Society, Tula's Institute</h4>

            <p>
              Led the Computer Society by organizing hackathons, technical
              workshops, seminars and coding events. Guided the team,
              collaborated with faculty members and encouraged innovation and
              student engagement.
            </p>

          </div>
        </div>

        {/* WISE */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="date">2024 – 2025</span>

            <h3>Chair</h3>

            <h4>IEEE WISE Sensor Council, Tula's Institute</h4>

            <p>
              Led initiatives focused on emerging technologies, research and
              innovation. Organized technical events and encouraged students to
              participate in multidisciplinary projects.
            </p>

          </div>
        </div>

        {/* E-Cell */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="date">2024 – 2025</span>

            <h3>Advisory Member</h3>

            <h4>Entrepreneurship Cell (E-Cell), Tula's Institute</h4>

            <p>
              Supported entrepreneurship programs, mentored student teams and
              contributed to startup events, innovation activities and business
              idea development.
            </p>

          </div>
        </div>

        {/* Internship */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span className="date">Nov 2025 – Feb 2026</span>

            <h3>Frontend Development Intern</h3>

            <h4>College Pathshala Consultancy</h4>

            <p>
              Developed responsive web applications using React, improved UI
              components, collaborated with the development team and gained
              hands-on experience in frontend development and client projects.
            </p>

          </div>
        </div>

      </div>

    </section>
  );
}

export default Experience;