import { useEffect, useRef, useState } from "react";
import { projects, titles } from "../content";
import { glideTo } from "../glideTo";
import { usePageColors } from "../hooks/usePageColors";
import { usePassingRow } from "../hooks/usePassingRow";
import { projectColors } from "../projectColors";
import ProjectRow from "./ProjectRow";
import "./Projects.css";

const PANEL_TIME = 520; // ms, a little longer than the panel's CSS transition
const SMALLEST_GAP = 16; // px above a project that is too tall for the screen

// Where a project's name has to go so that all of the open project, from its name
// to the end of its panel, is in the middle of the screen.
function getCenteredTop(row) {
  const panel = row.parentElement.querySelector(".project-panel-content");
  const height = row.offsetHeight + panel.offsetHeight;
  const room = document.documentElement.clientHeight - height;

  return Math.max(room / 2, SMALLEST_GAP);
}

export default function Projects({ lightsOn }) {
  const listRef = useRef(null);
  const movingUntil = useRef(0);
  const [open, setOpen] = useState(null);
  const [hovered, setHovered] = useState(null);
  const passing = usePassingRow(listRef);

  // Whose colours the page wears: hovered first, then open, then passing by.
  const lit = hovered ?? open ?? passing;
  const colors = projectColors[projects[lit]?.id];
  usePageColors(lightsOn ? colors?.day : (colors?.night ?? colors?.day));

  const toggle = (index) => {
    const row = listRef.current.querySelector(`[data-project-row="${index}"]`);
    const isClosing = open === index;
    const top = isClosing ? row.getBoundingClientRect().top : getCenteredTop(row);

    movingUntil.current = performance.now() + PANEL_TIME;
    glideTo(row, top, PANEL_TIME);
    setOpen(isClosing ? null : index);
    // The mouse may have come from another row without being noticed.
    setHovered((current) => (current === null ? null : index));
  };

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    // Rows sliding under a still mouse don't count as hovering over them.
    if (performance.now() < movingUntil.current) return;

    const row = event.target.closest("[data-project-row]");
    setHovered(row ? Number(row.dataset.projectRow) : null);
  };

  useEffect(() => {
    if (open === null) return;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;

      movingUntil.current = performance.now() + PANEL_TIME;
      setOpen(null);
      listRef.current
        .querySelector(`[data-project-row="${open}"] button`)
        .focus({ preventScroll: true });
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <section className="projects wrap arrive" id="projects">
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
            isOpen={index === open}
            onToggle={toggle}
          />
        ))}
      </ul>
    </section>
  );
}
