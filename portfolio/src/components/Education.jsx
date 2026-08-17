import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">

      <div className="education-heading">

        <h5>MY EDUCATION</h5>

        <h2>Academic Journey</h2>

        <p>
          My academic journey has provided me with a strong foundation in
          Computer Science, analytical thinking, problem-solving, and research,
          preparing me for software development and innovation.
        </p>

      </div>

      <div className="education-container">

        {/* B.Tech */}

        <div className="education-card">

          <span className="year">2022 – 2026</span>

          <h3>Bachelor of Technology</h3>

          <h4>Computer Science & Engineering</h4>

          <h5>Tula's Institute, Dehradun</h5>

          <p>
            Affiliated with Veer Madho Singh Bhandari Uttarakhand Technical
            University (UTU).
          </p>

          <div className="edu-tags">
            <span>CGPA : 8.0</span>
            <span>Computer Science</span>
            <span>UTU</span>
          </div>

        </div>

        {/* Class 12 */}

        <div className="education-card">

          <span className="year">2020 – 2022</span>

          <h3>Higher Secondary Education</h3>

          <h4>Science Stream</h4>

          <h5>Biology & Mathematics</h5>

          <p>
            Studied Physics, Chemistry, Biology and Mathematics with a strong
            focus on analytical thinking and scientific learning.
          </p>

          <div className="edu-tags">
            <span>85%</span>
            <span>Science</span>
            <span>Biology</span>
            <span>Mathematics</span>
          </div>

        </div>

        {/* Class 10 */}

        <div className="education-card">

          <span className="year">2019 – 2020</span>

          <h3>Secondary Education</h3>

          <h4>SEE / Class X</h4>

          <h5>School Education</h5>

          <p>
            Built a strong academic foundation with excellent performance,
            developing analytical and problem-solving skills from an early
            stage.
          </p>

          <div className="edu-tags">
            <span>97%</span>
            <span>Distinction</span>
            <span>Academic Excellence</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;