import { useLayoutEffect, useRef, useState } from "react";
import "./PenCircle.css";

// One pen stroke around a 1 x 1 box, a bit messy and going past its own start.
// The first pair is where the pen lands, then each row is one curve.
const START = [0.09, 0.24];
const CURVES = [
  [0.3, 0.01, 0.82, -0.01, 0.96, 0.3],
  [1.05, 0.64, 0.74, 0.94, 0.42, 0.96],
  [0.16, 0.98, -0.03, 0.78, 0.02, 0.48],
  [0.06, 0.24, 0.34, 0.07, 0.66, 0.06],
];

function strokeFor(width, height) {
  const scale = (value, i) =>
    (value * (i % 2 === 0 ? width : height)).toFixed(1);

  return `M${START.map(scale)} ${CURVES.map((c) => `C${c.map(scale)}`).join(" ")}`;
}

// Circles its parent, which needs "position: relative". The stroke is made to
// measure, so the pen keeps the same thickness around short and long names.
export default function PenCircle({ isDrawn }) {
  const svgRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const observer = new ResizeObserver(() => {
      setSize({ width: svg.clientWidth, height: svg.clientHeight });
    });

    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`pen-circle ${isDrawn ? "pen-circle-drawn" : ""}`}
      aria-hidden="true"
    >
      <path d={strokeFor(size.width, size.height)} pathLength="1" />
    </svg>
  );
}
