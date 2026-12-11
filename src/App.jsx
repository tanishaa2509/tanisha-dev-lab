import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { navLinks } from "./data/profile";

// Temporary anchors so the nav links scroll somewhere while we test.
// Each is replaced by a real section component in the next steps.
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
        {navLinks.map((l) => (
          <PlaceholderSection key={l.id} id={l.id} label={l.label} />
        ))}
      </main>
    </>
  );
}
