import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectPanels from "./components/projects/ProjectPanels";
import { navLinks } from "./data/profile";
import { projects } from "./data/projects";

// Experience and Contact are still placeholders. Project anchors now come
// from ProjectPanels, so they are filtered out here.
const projectIds = new Set(projects.map((p) => p.id));
const PLACEHOLDERS = navLinks.filter((l) => !projectIds.has(l.id));

function PlaceholderSection({ id, label }) {
  return (
    <section
      id={id}
      className="container"
      style={{ minHeight: "60svh", paddingBlock: "var(--space-8)" }}
    >
      <p className="mono-label" style={{ color: "var(--color-ink-muted)" }}>
        Placeholder
      </p>
      <h2>{label}</h2>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ProjectPanels />
        {PLACEHOLDERS.map((l) => (
          <PlaceholderSection key={l.id} id={l.id} label={l.label} />
        ))}
      </main>
    </>
  );
}
