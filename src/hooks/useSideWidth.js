import { useSyncExternalStore } from "react";

const PAGE_WIDTH = 1200; // the widest .wrap in index.css
const NARROWEST_SIDE = 300; // less than this and there's no room beside the text
const STEP = 20;

function subscribe(onChange) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getSideWidth() {
  const side = (document.documentElement.clientWidth - PAGE_WIDTH) / 2;
  if (side < NARROWEST_SIDE) return 0;
  return Math.floor(side / STEP) * STEP;
}

// How much room there is on each side of the page, or 0 if it is too little.
// It is rounded down to steps, so it doesn't change with every pixel of resizing.
export function useSideWidth() {
  return useSyncExternalStore(subscribe, getSideWidth);
}
