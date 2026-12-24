import { useEffect } from "react";

const root = document.documentElement;

// Recolours the whole page by replacing its three main colours. Without
// colours, the page goes back to the defaults in index.css.
export function usePageColors(colors) {
  useEffect(() => {
    if (!colors) return;

    const names = Object.keys(colors);
    names.forEach((name) => root.style.setProperty(`--${name}`, colors[name]));

    return () => {
      names.forEach((name) => root.style.removeProperty(`--${name}`));
    };
  }, [colors]);
}
