import "./Hero.css";
import hero from "../assets/hero.png";
import resume from "../assets/documents/resume.pdf";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <div className="hero-text">

          <h3>Hello, I'm</h3>

          <h1>
            Ankriti <span>Karn</span>
          </h1>

          <h2>Computer Science Engineer</h2>

          <p>
            Building modern web experiences, exploring Artificial Intelligence,
            and creating innovative solutions that make a real-world impact.
          </p>

          <div className="hero-buttons">

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn"
            >
              View Resume
            </a>

            <a
              href={resume}
              download="Ankriti_Karn_Resume.pdf"
              className="download-btn"
            >
              Download Resume
            </a>

          </div>

        </div>

        <div className="hero-image">

          <div className="image-card">
            <img src={hero} alt="Ankriti Karn" />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;