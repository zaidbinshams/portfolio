import { moreProjects, titles } from "../content";
import SectionTitle from "./SectionTitle";
import "./MoreProjects.css";

export default function MoreProjects() {
  return (
    <section className="section wrap" id="more-projects">
      <SectionTitle title={titles.moreProjects} />

      <ul className="more-projects">
        {moreProjects.map(({ id, title, note, description, github }) => (
          <li key={id}>
            <div className="more-projects-heading">
              <h3>
                <a href={github} target="_blank" rel="noreferrer">
                  {title}
                </a>
              </h3>
              {note && <span className="hand">{note}</span>}
            </div>

            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
