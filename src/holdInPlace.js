// Keeps an element at the same height on the screen while things above it grow
// or shrink, by scrolling by exactly as much as it moves.
let latestHold = 0;

const letGo = () => {
  latestHold += 1;
};

// If the visitor scrolls, they are in charge.
window.addEventListener("wheel", letGo, { passive: true });
window.addEventListener("touchmove", letGo, { passive: true });

export function holdInPlace(element, duration) {
  const startTop = element.getBoundingClientRect().top;
  const endTime = performance.now() + duration;

  latestHold += 1;
  const thisHold = latestHold;

  const correct = (now) => {
    if (thisHold !== latestHold) return;

    const moved = element.getBoundingClientRect().top - startTop;
    if (Math.abs(moved) > 0.5) {
      window.scrollBy({ top: moved, behavior: "instant" });
    }

    if (now < endTime) requestAnimationFrame(correct);
  };

  requestAnimationFrame(correct);
}
