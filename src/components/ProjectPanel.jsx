import Print from "./Print";
import "./ProjectPanel.css";

// What opens under a project's name.
export default function ProjectPanel({ id, project, onClose }) {
  const { title, description, technologies, live, github } = project;

  return (
    <div className="project-panel" id={id}>
      <div className="project-panel-clip">
        <div className="project-panel-content">
          <div>
            <p className="project-description">{description}</p>
            <p className="project-technologies">{technologies.join(", ")}</p>

            <div className="project-actions">
              <a
                className="button button-filled"
                href={live}
                target="_blank"
                rel="noreferrer"
              >
                Open it
              </a>
              <a
                className="button"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <button
                className="button button-plain"
                type="button"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>

          <Print>
            <img
              src={`/projects/${project.id}.webp`}
              alt={`${title} screenshot`}
              width="1280"
              height="800"
              loading="lazy"
            />
          </Print>
        </div>
      </div>
    </div>
  );
}
