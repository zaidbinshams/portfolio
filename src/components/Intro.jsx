import { intro, links } from "../content";
import "./Intro.css";

export default function Intro() {
  return (
    <section className="intro wrap arrive">
      <div className="intro-bio">
        <h1>{intro.greeting}</h1> {intro.bio} <s>{intro.crossedOut}</s>{" "}
        <span className="hand">{intro.correction}</span>
      </div>

      <p className="intro-recruiter">
        {intro.recruiterQuestion}{" "}
        <a
          className="hand"
          href={links.resume}
          target="_blank"
          rel="noreferrer"
        >
          {intro.resumeLink}
        </a>
      </p>
    </section>
  );
}
