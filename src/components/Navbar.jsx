import { useEffect, useState } from "react";
import { profile, navLinks } from "../data/profile";
import "./Navbar.css";

const DESKTOP_QUERY = "(min-width: 1080px)";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  // Close the menu on Escape and whenever we cross into the desktop layout
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => e.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Track which section is currently in view to highlight the active nav pill
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestId = "";
        let bestRatio = 0;
        for (const link of navLinks) {
          const ratio = visible.get(link.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = link.id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    const onScroll = () => {
      if (window.scrollY < 160) setActiveId("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav__bar">
        <a
          className="nav__brand"
          href="#top"
          onClick={() => {
            setActiveId("");
            close();
          }}
        >
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__name">{profile.name}</span>
          <span className="nav__role">{profile.role}</span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-label">{open ? "Close" : "Menu"}</span>
          <span className="nav__toggle-icon" aria-hidden="true" />
        </button>

        <nav aria-label="Primary">
          <ul id="primary-nav" className="nav__menu" data-open={open}>
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    className="nav__link"
                    href={link.href}
                    data-active={isActive ? "true" : undefined}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveId(link.id);
                      close();
                    }}
                  >
                    {link.index && <span className="nav__idx">{link.index}</span>}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
