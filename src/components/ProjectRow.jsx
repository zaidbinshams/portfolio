import { useRef } from "react";
import PenCircle from "./PenCircle";
import ProjectPanel from "./ProjectPanel";
import "./ProjectRow.css";

export default function ProjectRow({ project, index, isLit, isOpen, onToggle }) {
  const { id, title, note, live, github } = project;
  const panelId = `${id}-panel`;
  const nameRef = useRef(null);

  const handleRowClick = (event) => {
    // The links in the row do their own thing.
    if (!event.target.closest("a")) onToggle(index);
  };

  const closeFromPanel = () => {
    onToggle(index);
    // The Close button disappears, so put keyboard focus back on the name.
    nameRef.current.focus({ preventScroll: true });
  };

  return (
    <li
      className={`project ${isLit ? "project-lit" : ""} ${isOpen ? "project-open" : ""}`}
    >
      {/* The whole row can be clicked. The button inside it is for keyboards and
          screen readers, and its clicks reach the row too. */}
      <div
        className="project-row"
        data-project-row={index}
        onClick={handleRowClick}
      >
        <div className="project-heading">
          <h3 className="project-name">
            <button
              ref={nameRef}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              {title}
              <PenCircle isDrawn={isOpen} />
            </button>
          </h3>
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

        <svg className="project-plus" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M15 2c1 9-1 17 0 26M2 16c9-2 17 0 26-2" />
        </svg>
      </div>

      <ProjectPanel id={panelId} project={project} onClose={closeFromPanel} />
    </li>
  );
}
