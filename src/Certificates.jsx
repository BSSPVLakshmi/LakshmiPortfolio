
const certificates = [
  {
    title: "Python Full Stack",
    organization: "My Access Pvt. Ltd.",
    file: "#",
  },
  {
    title: "Java",
    organization: "Infosys Springboard",
    file: "#",
  },
  {
    title: "JavaScript",
    organization: "freeCodeCamp",
    file: "#",
  },
  {
    title: "Data Structures & Algorithms",
    organization: "Smart Interviews",
    file: "#",
    description: "Completed 3 phases",
  },
  {
    title: "Prompt Engineering",
    organization: "Naukri Campus",
    file: "#",
  },
  {
    title: "Basics of AI & ML",
    organization: "Accenture",
    file: "#",
  },
];

function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <h2>Certifications</h2>
      <p className="certificates-subtitle">
        Continuous learning and skill development
      </p>

      <div className="certificates-container">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <div className="certificate-icon">
              <span className="certificate-symbol">✦</span>
            </div>

            <div className="certificate-content">
              <h3>{certificate.title}</h3>
              <p>{certificate.organization}</p>
              {certificate.description && (
                <span>{certificate.description}</span>
              )}
            </div>

            {/* <a
              href={certificate.file}
              target="_blank"
              rel="noreferrer"
              className="certificate-view-btn"
            >
              View <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a> */}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
