export default function Skills() {
  const skillCategories = {
    Frontend: [
      "JavaScript",
      "TypeScript",
      "React",
      "React Native",
      "Next.js",
      "Three.js",
      "Tailwind",
      "Redux",
    ],
    Backend: [
      "Java",
      "Node.js",
      "Express",
      "Ruby",
      "Rails",
      "SQL",
      "SQLite",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
    ],
    Other: ["AWS", "Vercel", "Playwright", "GitHub", "GitLab", "CI/CD"],
  };

  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>SKILLS</h1>
      </div>
      <div className="main-content-container">
        {Object.entries(skillCategories).map(([category, skills]) => (
          <div key={category} className="skill-group">
            <h2 className="bold-header">{category}</h2>
            <div className="skill-list">
              {skills.map((skill, idx) => (
                <span className="skill-tag" key={idx}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
