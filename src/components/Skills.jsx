import { knownSkills, learningSkills, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-content">
        <SectionTitle title={titles.skills} />

        <ul className="skills-list">
          {knownSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <ul className="skills-list hand">
          {learningSkills.map((skill) => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
