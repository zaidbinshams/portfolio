import { knownSkills, learningSkills, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./Skills.css";

// The learning skills that get written in after this known one. Any whose
// "after" doesn't match a known skill go at the very end, so none get lost.
function findLearning(skill, isLast) {
  return learningSkills
    .filter(
      ({ after }) =>
        after === skill || (isLast && !knownSkills.includes(after)),
    )
    .map(({ name }) => name)
    .join(", ");
}

// Marked like a correction on paper: a ^ in the line, and the words above it.
function Insertion({ children }) {
  return (
    <span className="insertion">
      <span className="visually-hidden"> learning: </span>
      <span className="hand insertion-text">{children}</span>
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 18L10 3l8 15" />
      </svg>
    </span>
  );
}

export default function Skills() {
  return (
    <section className="section wrap" id="skills">
      <SectionTitle title={titles.skills} />

      <ul className="skills">
        {knownSkills.map((skill, index) => {
          const isLast = index === knownSkills.length - 1;
          const learning = findLearning(skill, isLast);

          return (
            <li key={skill}>
              <span className="skill">
                {skill}
                {!isLast && ","}
                {learning && <Insertion>{learning}</Insertion>}
              </span>{" "}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
