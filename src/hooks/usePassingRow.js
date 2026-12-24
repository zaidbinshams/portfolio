import { useEffect, useState } from "react";

const noHover = window.matchMedia("(hover: none), (max-width: 760px)");
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Phones can't hover, so there the row passing the middle of the screen counts
// as the hovered one. Returns its position in the list, or null.
export function usePassingRow(listRef) {
  const [passing, setPassing] = useState(null);

  useEffect(() => {
    const findPassingRow = () => {
      // Before any scrolling, the page keeps its default colour.
      if (!noHover.matches || lessMotion.matches || window.scrollY < 12) {
        setPassing(null);
        return;
      }

      const middle = window.innerHeight * 0.45;
      const rows = [...listRef.current.querySelectorAll("[data-project-row]")];
      const index = rows.findIndex((row) => {
        const { top, bottom } = row.getBoundingClientRect();
        return top <= middle && bottom > middle;
      });

      setPassing(index === -1 ? null : index);
    };

    window.addEventListener("scroll", findPassingRow, { passive: true });
    return () => window.removeEventListener("scroll", findPassingRow);
  }, [listRef]);

  return passing;
}
