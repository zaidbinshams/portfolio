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
