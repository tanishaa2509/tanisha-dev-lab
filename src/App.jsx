import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/about/About";
import ProjectPanels from "./components/projects/ProjectPanels";
import Experience from "./components/experience/Experience";
import Contact from "./components/contact/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ProjectPanels />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

