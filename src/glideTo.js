// Moves an element to a height on the screen by scrolling the page, even while
// things above it grow or shrink. "top" is the distance from the top of the
// screen. Give its current one to keep it where it is.
let latestGlide = 0;

const letGo = () => {
  latestGlide += 1;
};

// If the visitor scrolls, they are in charge.
window.addEventListener("wheel", letGo, { passive: true });
window.addEventListener("touchmove", letGo, { passive: true });

const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Starts and ends slowly. Takes and gives a number from 0 to 1.
const ease = (progress) => progress * progress * (3 - 2 * progress);

export function glideTo(element, top, duration) {
  const startTop = element.getBoundingClientRect().top;
  const startTime = performance.now();

  latestGlide += 1;
  const thisGlide = latestGlide;

  const step = (now) => {
    if (thisGlide !== latestGlide) return;

    const progress = Math.min(Math.max((now - startTime) / duration, 0), 1);
    const done = lessMotion.matches ? 1 : ease(progress);
    const wanted = startTop + (top - startTop) * done;

    const off = element.getBoundingClientRect().top - wanted;
    if (Math.abs(off) > 0.5) {
      window.scrollBy({ top: off, behavior: "instant" });
    }

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}
