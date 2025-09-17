import React from "react";

export default function Skills() {
  return (
    <div className="skills-section fade-in-section">
      <h2 className="section-heading">My Professional Skills</h2>

      {/* Frontend Skills */}
      <div className="skill-group">
        <h3>Frontend Development</h3>
        {[
          { name: "HTML", level: "95%" },
          { name: "CSS", level: "90%" },
          { name: "JavaScript", level: "92%" },
          { name: "Bootstrap", level: "88%" },
          { name: "JQuery", level: "75%" },
          { name: "ReactJS", level: "90%" },
          { name: "VanillaJS", level: "85%" },
          { name: "TypeScript", level: "70%" },
          { name: "React Native", level: "65%" },
        ].map((skill, i) => (
          <div className="skill-bar" key={i}>
            <p>{skill.name}</p>
            <div className="bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Programming & Backend */}
      <div className="skill-group">
        <h3>Programming & Backend</h3>
        {[
          { name: "C++", level: "85%" },
          { name: "OOP", level: "88%" },
          { name: "NodeJS", level: "80%" },
          { name: "ExpressJS", level: "78%" },
          { name: "PHP / Laravel", level: "85%" },
        ].map((skill, i) => (
          <div className="skill-bar" key={i}>
            <p>{skill.name}</p>
            <div className="bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Databases */}
      <div className="skill-group">
        <h3>Databases</h3>
        {[
          { name: "MySQL", level: "82%" },
          { name: "MongoDB", level: "75%" },
        ].map((skill, i) => (
          <div className="skill-bar" key={i}>
            <p>{skill.name}</p>
            <div className="bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
