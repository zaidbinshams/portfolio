import { useEffect } from "react";

const root = document.documentElement;

// Recolours the whole page by replacing its three main colours. Without
// colours, the page goes back to the defaults in index.css.
export function usePageColors(colors) {
  useEffect(() => {
    if (!colors) return;

    const values = { ...colors, scrollbar: colors.pen };
    const names = Object.keys(values);
    names.forEach((name) => root.style.setProperty(`--${name}`, values[name]));

    return () => {
      names.forEach((name) => root.style.removeProperty(`--${name}`));
    };
  }, [colors]);
}
