
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <h2>Let's Connect!</h2>

        <p className="contact-description">
          I'm always interested in new opportunities and exciting
          projects. Whether you have a question, want to collaborate,
          or just want to say hi, feel free to reach out!
        </p>

        {/* Email */}
        <a
          href="mailto:srivallibalabhadra99@gmail.com"
          className="contact-card"
        >
          <div className="contact-icon">✉</div>

          <div>
            <span>Email</span>
            <h3>srivallibalabhadra99@gmail.com</h3>
          </div>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/lakshmi-balabhadra-76b85131b/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <div className="contact-icon">in</div>

          <div>
            <span>LinkedIn</span>
            <h3>Connect with me professionally</h3>
          </div>
        </a>

      </div>
    </section>
  );
}

export default Contact;
