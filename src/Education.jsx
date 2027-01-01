
import {
  GraduationCap,
  BookOpen,
  Trophy
} from "lucide-react";

const educationDetails = [
  {
    icon: GraduationCap,
    title: "B.Tech",
    subtitle: "Computer Science & Engineering",
    score: "CGPA: 8.71",
    college: "Shri Vishnu Engineering College for Women"
  },
  {
    icon: BookOpen,
    title: "Diploma",
    subtitle: "Computer Engineering",
    score: "93.14%",
    college: "BVC Institute of Technology & Science"
  },
  {
    icon: Trophy,
    title: " ECET Rank",
    subtitle: "Andhra Pradesh",
    score: "106",
    
  }
];

function Education() {
  return (
    <section className="education" id="education">

      <div className="education-heading">
        <h2>Education</h2>
        <p>My Academic Journey</p>
      </div>

      <div className="education-container">

        {educationDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="education-card" key={index}>

              <div className="education-icon">
                <Icon size={35} />
              </div>

              <div className="education-info">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <h4>{item.score}</h4>
                <span>{item.college}</span>
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Education;
