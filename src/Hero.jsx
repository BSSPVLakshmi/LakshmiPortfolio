import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="about">

      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-container">

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#internship">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#achievement">Achievements</a>
          <a href="#skills">Skills</a>
          
        </div>
        <a href="#contact" className="connect-btn">
          Let's Connect
          <ArrowRight size={18} />
        </a>
        </div>
      </nav>

      {/* About Me Section */}
      <div className="hero-content">

        {/* Profile Image */}
        <div className="hero-image">
          <img
            src="/images/profile.jpg"
            alt="Lakshmi Balabhadra"
          />
        </div>

        {/* About Content */}
        <div className="hero-info">

          <span className="about-label">
            About Me
          </span>
          
          <h1>
            Lakshmi <span>Balabhadra</span>
          </h1>

          <h2>
            Aspiring Software Engineer
          </h2>

          <div className="title-line"></div>

          <p className="hero-description">
            I am a final-year B.Tech student passionate about
            software development, web technologies and
            problem-solving. I enjoy building applications
            and learning new technologies.
          
          
             Currently looking for opportunities to start my
             professional career and contribute to real-world projects.
             </p>
           

        </div>
      </div>

    </section>
  );
}

export default Hero;
