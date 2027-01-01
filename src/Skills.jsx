
import {
  Coffee,
  Code2,
  Braces,
  Atom,
  Globe,
  Palette,
  Server,
  Database,
  GitBranch,
  Brain,
  Terminal
} from 'lucide-react';

const skills = [
  { name: "Java", icon: Coffee },
  { name: "Python", icon: Code2 },
  { name: "JavaScript", icon: Braces },
  { name: "React.js", icon: Atom },
  { name: "HTML", icon: Globe },
  { name: "CSS", icon: Palette },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Server },
  { name: "Spring Boot", icon: Coffee },
  { name: "MongoDB", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Code2 },
  { name: "OOPS", icon: Brain },
  { name: "REST APIs", icon: Terminal }
];

function Skills() {
  return (
    <section className="skills" id="skills">

      {/* Section Heading */}
      <h2>My Skills</h2>

      <p className="skills-subtitle">
        Technologies and tools I work with
      </p>

      {/* Skills Grid */}
      <div className="skills-container">

        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                <Icon size={32} />
              </div>

              <h3>{skill.name}</h3>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Skills;
