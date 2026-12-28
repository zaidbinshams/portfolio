import { useMemo } from "react";
import { doodleWords } from "../content";
import { doodles } from "../doodles";
import { useSideWidth } from "../hooks/useSideWidth";
import { scatterDoodles } from "../scatterDoodles";
import "./SideDoodles.css";

// Enough for the whole page with a project open. The rest is cut off, so make it
// higher if the page grows.
const HEIGHT = 3600;

function Side({ side, width, words, seed }) {
  const items = useMemo(
    () => scatterDoodles({ width, height: HEIGHT, words, seed }),
    [width, words, seed],
  );

  return (
    <svg className={`side-doodles-${side}`} width={width} height={HEIGHT}>
      {items.map(({ word, name, x, y, size, turn }) => {
        const place = `translate(${side === "left" ? width - x : x} ${y}) rotate(${turn})`;
        const key = `${x} ${y}`;

        return word ? (
          <text key={key} transform={place} fontSize={size}>
            {word}
          </text>
        ) : (
          <path
            key={key}
            transform={`${place} scale(${size})`}
            d={doodles[name]}
            strokeWidth={2.7 / Math.sqrt(size)}
          />
        );
      })}
    </svg>
  );
}

// Half the words go on each side.
const leftWords = doodleWords.filter((_, index) => index % 2 === 0);
const rightWords = doodleWords.filter((_, index) => index % 2 === 1);

// What someone bored in class would draw in the margins. Only on wide screens.
export default function SideDoodles() {
  const width = useSideWidth();
  if (width === 0) return null;

  return (
    <div className="side-doodles arrive" aria-hidden="true">
      <Side side="left" width={width} words={leftWords} seed={11} />
      <Side side="right" width={width} words={rightWords} seed={29} />
    </div>
  );
}
