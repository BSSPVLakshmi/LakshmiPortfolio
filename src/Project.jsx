
const projects = [
  {
    title: "AI Study Assistant",
    image: "public/images/AiStudy.png",
    description:"An AI-powered learning platform that enables students to upload PDFs, website URLs, and YouTube links and ask questions based on the provided content using Retrieval-Augmented Generation (RAG). It also includes an AI Quiz Generator that creates quizzes  and an Educational Chatbot that answers education-related questions to support students learning.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Groq API",
      "RAG"
    ],
    github: "https://github.com/BSSPVLakshmi/AI-Study-Assistant",
    
  },

  {
    title: "AP EAPCET College Predictor",
    image: "public/images/college-predictor.jpeg",
    description:
      "A machine learning-based application that predicts suitable engineering colleges based on rank, category, gender, and preferred branch using previous-year cutoff data.",
    technologies: [
      "Python",
      "Random Forest",
      "NumPy",
      "Pandas",
      "React.js"
    ],
    github: "https://github.com/BSSPVLakshmi/College_Predictor",
  },

  {
    title: "Eco Crafty",
    image: "/images/ecocrafty.png",
    description:
    "Developed EcoCrafty, an e-commerce platform designed to promote sustainable shopping by connecting local artisans with customers. The platform allows users to explore handmade and eco-friendly products, view product details, search and filter products, and manage their shopping experience through cart and wishlist features.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
      "XAMPP"
    ],
    github: "https://github.com/BSSPVLakshmi/Eco_Crafty",
  
  },

  {
    title: "Flight Finder",
    image: "/images/flightfinder.jpeg",
    description:
    "FlightFinder is a full-stack flight booking web application that allows users to search, filter, and book flights seamlessly. Designed for convenience, it helps users explore flight options, select seats, and complete bookings with an intuitive user interface and smooth functionality.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    github: "YOUR_GITHUB_LINK",
    demo: "YOUR_LIVE_DEMO_LINK"
  },

  
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <p className="projects-subtitle">
        Some of the projects I've worked on
      </p>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <h4>Technologies Used</h4>

              <div className="project-skills">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
  >
    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.67 1.98 3.48 1.4.1-.73.39-1.22.7-1.5-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.3-2.6 5.25-5.09 5.53.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
  </svg>  View Code
                </a>

                
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
