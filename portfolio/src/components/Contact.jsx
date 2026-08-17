import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">

        <h5>GET IN TOUCH</h5>

        <h2>Let's Connect</h2>

        <p>
          I'm always excited to connect with professionals, recruiters,
          researchers, and fellow developers. Whether you have an opportunity,
          collaboration, or simply want to say hello, I'd love to hear from you.
        </p>

      </div>

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <div className="info-card">
            <h3>Email</h3>

            <a href="mailto:ankritikarn366@gmail.com">
              ankritikarn366@gmail.com
            </a>

          </div>

          <div className="info-card">

            <h3>Phone</h3>

            <a href="tel:+9779713304925">
              +977 9713304925
            </a>

          </div>

          <div className="info-card">

            <h3>Location</h3>

            <p>Janakpur, Nepal</p>

          </div>

          <div className="info-card">

            <h3>LinkedIn</h3>

            <a
              href="https://www.linkedin.com/in/ankriti-karn-b35051282/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/ankriti-karn-b35051282
            </a>

          </div>

          <div className="info-card">

            <h3>GitHub</h3>

            <a
              href="https://github.com/ankritikarn366-star"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/ankritikarn366-star
            </a>

          </div>

        </div>

        {/* Contact Form */}

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;