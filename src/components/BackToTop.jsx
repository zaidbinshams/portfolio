import { backToTop } from "../content";
import "./BackToTop.css";

const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// The link by itself would jump there, so scroll instead.
function scrollToTop(event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: lessMotion.matches ? "auto" : "smooth" });
  // So the next Tab press continues from the top as well.
  document.getElementById("top").focus({ preventScroll: true });
}

export default function BackToTop() {
  return (
    <a className="hand back-to-top" href="#top" onClick={scrollToTop}>
      <svg className="back-to-top-arrow" viewBox="0 0 24 30" aria-hidden="true">
        <path d="M12 28C10 20 14 12 12 3M3 12C7 10 10 7 12 2C14 7 17 10 21 11" />
      </svg>

      <span>
        {backToTop}
        <svg
          className="back-to-top-line"
          viewBox="0 0 130 8"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path pathLength="1" d="M2 5C30 2 62 6 90 3S118 4 128 3" />
        </svg>
      </span>
    </a>
  );
}
