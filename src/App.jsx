import Header from "./components/Header";
import Intro from "./components/Intro";
import Projects from "./components/Projects";
import Work from "./components/Work";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Reveal from "./components/Reveal";
import Footer from "./components/Footer";
import { useLights } from "./hooks/useLights";

function App() {
  const { lightsOn, toggleLights } = useLights();

  return (
    <>
      <Header lightsOn={lightsOn} onToggleLights={toggleLights} />

      <main>
        <Intro />

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <Work />
        </Reveal>

        <Reveal>
          <Education />
        </Reveal>

        <Reveal>
          <Skills />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
        <Footer />
      </main>
    </>
  );
}

export default App;
