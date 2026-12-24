import { useRef, useState } from "react";
import { projects, titles } from "../content";
import { usePageColors } from "../hooks/usePageColors";
import { usePassingRow } from "../hooks/usePassingRow";
import { projectColors } from "../projectColors";
import ProjectRow from "./ProjectRow";
import "./Projects.css";

export default function Projects({ lightsOn }) {
  const listRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const passing = usePassingRow(listRef);

  const lit = hovered ?? passing;
  const colors = projectColors[projects[lit]?.id];
  usePageColors(lightsOn ? colors?.day : (colors?.night ?? colors?.day));

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const row = event.target.closest("[data-project-row]");
    setHovered(row ? Number(row.dataset.projectRow) : null);
  };

  return (
    <section className="wrap" id="projects">
      <h2 className="visually-hidden">{titles.projects.text}</h2>

      <ul
        className={`project-list ${lit === null ? "" : "project-list-lit"}`}
        ref={listRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHovered(null)}
      >
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index}
            isLit={index === lit}
          />
        ))}
      </ul>
    </section>
  );
}
