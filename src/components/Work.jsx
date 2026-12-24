import { work, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./Work.css";

function WorkEntry({ role, organisation, dates, description }) {
  return (
    <article className="work-entry">
      <div className="work-entry-main">
        <h3>{role}</h3>
        <p className="work-organisation">{organisation}</p>
      </div>

      <p className="work-dates">{dates}</p>

      {description && (
        <p className="work-description">{description}</p>
      )}
    </article>
  );
}

function Work() {
  return (
    <section className="work" id="experience">
      <div className="work-content">
        <SectionTitle title={titles.work} />

        <div className="work-list">
          {work.map((entry) => (
            <WorkEntry
              key={`${entry.role}-${entry.organisation}`}
              {...entry}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
