// Scrolls the page while a project opens, so that all of it ends up on the screen.
const GAP = 16; // px that always stay free above a project

let latestScroll = 0;

export function stopScrolling() {
  latestScroll += 1;
}

// If the visitor scrolls, they are in charge.
window.addEventListener("wheel", stopScrolling, { passive: true });
window.addEventListener("touchmove", stopScrolling, { passive: true });

const getHeight = (element) => element.getBoundingClientRect().height;

// How far to scroll, which is 0 if the project will fit where it is. "project"
// is its <li>, just before it opens.
function getDistance(project, panelHeight) {
  const row = project.querySelector(".project-row");
  const screenHeight = document.documentElement.clientHeight;

  // A project that is open above this one is about to close.
  let closing = 0;
  for (
    let above = project.previousElementSibling;
    above;
    above = above.previousElementSibling
  ) {
    closing += getHeight(above.querySelector(".project-panel"));
  }

  const top = row.getBoundingClientRect().top - closing;
  const height = getHeight(row) + panelHeight;

  // The next project's name stays visible too, unless the screen is too small.
  const roomBelow = Math.min(getHeight(row) + GAP, (screenHeight - height) / 2);
  const lowestTop = Math.max(screenHeight - roomBelow - height, GAP);

  if (top > lowestTop) return top - lowestTop;
  if (top < GAP) return top - GAP;
  return 0;
}

// "time" is how long opening takes at most, in ms.
export function scrollToProject(project, time) {
  const panel = project.querySelector(".project-panel");
  const fullHeight = getHeight(panel.querySelector(".project-panel-content"));
  const startHeight = getHeight(panel);

  const endTime = performance.now() + time;
  const start = window.scrollY;
  const distance = getDistance(project, fullHeight);

  stopScrolling();
  const thisScroll = latestScroll;

  // The scrolling is always as far along as the opening is. Together they look
  // like one movement.
  const step = () => {
    if (thisScroll !== latestScroll) return;

    const toGo = fullHeight - startHeight;
    const isOver = toGo < 1 || performance.now() > endTime;
    const progress = isOver ? 1 : (getHeight(panel) - startHeight) / toGo;
    window.scrollTo({ top: start + distance * progress, behavior: "instant" });

    if (!isOver) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}
