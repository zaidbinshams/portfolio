import { useEffect } from "react";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Projects from "./components/Projects";
import WorkAndEducation from "./components/WorkAndEducation";
import Skills from "./components/Skills";
import MoreProjects from "./components/MoreProjects";
import Contact from "./components/Contact";
import Reveal from "./components/Reveal";
import SideDoodles from "./components/SideDoodles";
import { useLights } from "./hooks/useLights";

function App() {
  const { lightsOn, toggleLights } = useLights();

  // For links to a section, like /#contact. The browser looks for it too early,
  // before React has put it on the page. After a reload it already has a place.
  useEffect(() => {
    if (window.scrollY > 0) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <SideDoodles />

      <Header lightsOn={lightsOn} onToggleLights={toggleLights} />

      <main>
        <Intro />

        <Projects lightsOn={lightsOn} />

        <Reveal>
          <WorkAndEducation />
        </Reveal>

        <Reveal>
          <Skills />
        </Reveal>

        <Reveal>
          <MoreProjects />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </>
  );
}

export default App;
