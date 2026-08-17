import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h2>Ankriti Karn</h2>

        <p>
          Computer Science Engineer | Frontend Developer | AI & Research Enthusiast
        </p>

        <div className="footer-links">

          <a
            href="mailto:ankritikarn366@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/ankriti-karn-b35051282/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/ankritikarn366-star"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Ankriti karn. All Rights Reserved.
        </p>

        <p className="credit">
          Designed & Developed using React.js
        </p>

      </div>

    </footer>
  );
}

export default Footer;