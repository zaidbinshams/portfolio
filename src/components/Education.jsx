import { education, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./Education.css";

function EducationEntry({
  institution,
  qualification,
  score,
  dates,
}) {
  return (
    <article className="education-entry">
      <div className="education-entry-main">
        <h3>{institution}</h3>
        <p className="education-qualification">{qualification}</p>
        <p className="education-details">{score}</p>
      </div>

      <p className="education-dates">{dates}</p>
    </article>
  );
}

function Education() {
  return (
    <section className="education" id="education">
      <div className="education-content">
        <SectionTitle title={titles.education} />

        <div className="education-list">
          {education.map((entry) => (
            <EducationEntry
              key={`${entry.institution}-${entry.qualification}`}
              {...entry}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
