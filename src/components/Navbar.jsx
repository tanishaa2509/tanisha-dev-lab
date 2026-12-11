import { useEffect, useState } from "react";
import { profile, navLinks } from "../data/profile";
import "./Navbar.css";

const DESKTOP_QUERY = "(min-width: 1080px)";

export default function Navbar() {
  const [open, setOpen] = useState(false);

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

  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="container nav__bar">
        <a className="nav__brand" href="#top" onClick={close}>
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
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="nav__link" href={link.href} onClick={close}>
                  {link.index && <span className="nav__idx">{link.index}</span>}
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav__resume">
              <a
                className="btn btn--outline btn--sm"
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
