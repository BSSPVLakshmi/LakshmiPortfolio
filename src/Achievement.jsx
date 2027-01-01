
function Achievement() {
  return (
    <section className="achievement" id="achievement">

      <h2>Achievements</h2>
      <p className="achievement-subtitle">
        Highlights of my journey
      </p>

      <div className="achievement-card">

        <div className="achievement-image">
          <img
            src="/images/hackathon1.jpeg"
            alt="Receiving hackathon first prize"
          />
        </div>

        <div className="achievement-content">

          <h3>First Prize - Hackathon</h3>

          <h4>MedhaManthan@Veda 2025</h4>

          <p>Organized by:Aditya University,Surampalem</p>

          <p>Year: 2025</p>

          <p>
            Our team secured First Prize in the hackathon by developing AI Study Assistant among more than 70+ teams, an AI-powered platform that helps students learn through PDFs, websites, and YouTube videos, ask questions, and generate quizzes. This experience improved my teamwork, problem-solving, and development skills.
          </p>

          <div className="achievement-images">
            <img
              src="/images/hackathon2.jpeg"
            />
          </div>

        </div>
      </div>

    </section>
  );
}

export default Achievement;
