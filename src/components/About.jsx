import { intro } from "../content";
import "./About.css";

function About() {
  return (
    <section className="about" id="top">
      <div className="about-content">
        <h1>{intro.greeting}</h1>

        <p>
          {intro.bio} <s>{intro.crossedOut}</s>{" "}
          <span className="hand">{intro.correction}</span>
        </p>
      </div>
    </section>
  );
}

export default About;
