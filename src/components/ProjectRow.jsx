import "./ProjectRow.css";

export default function ProjectRow({ project, index, isLit }) {
  const { title, note, live, github } = project;

  return (
    <li className={`project ${isLit ? "project-lit" : ""}`}>
      <div className="project-row" data-project-row={index}>
        <div className="project-heading">
          <h3 className="project-name">{title}</h3>
          <span className="hand project-note">{note}</span>
        </div>

        <div className="project-links">
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${title}, live site`}
          >
            Live
          </a>
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${title} on GitHub`}
          >
            GitHub
          </a>
        </div>
      </div>
    </li>
  );
}
