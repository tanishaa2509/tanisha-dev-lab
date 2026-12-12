import { useRef } from "react";
import { profile } from "../../data/profile";
import useSectionReveal from "../useSectionReveal";
import "./Contact.css";

// Display text for a URL: drop the protocol and any trailing slash
const display = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function Contact() {
  const root = useRef(null);
  useSectionReveal(root);

  const { github, linkedin, email } = profile.links;

  // Only channels that really exist in the profile data are rendered.
  const channels = [
    github && { id: "github", label: "GitHub", value: display(github), href: github, external: true },
    linkedin && { id: "linkedin", label: "LinkedIn", value: display(linkedin), href: linkedin, external: true },
    email && { id: "email", label: "Email", value: email, href: `mailto:${email}`, external: false },
  ].filter(Boolean);

  return (
    <section id="contact" ref={root} className="ct grid-bg" aria-labelledby="contact-title">
      <div className="container">
        <div className="ct__intro" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Get in touch</h2>
          <p className="ct__lede">
            Reach me by email, or see my code and background on GitHub and LinkedIn.
          </p>
        </div>

        <ul className="ct__panel" data-reveal>
          {channels.map((c) => (
            <li key={c.id}>
              <a
                className="ct__row"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="mono-label ct__label">{c.label}</span>
                <span className="ct__value">{c.value}</span>
                <span className="ct__go" aria-hidden="true">
                  {c.external ? "↗" : "→"}
                </span>
                {c.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <p className="ct__top" data-reveal>
          <a className="ct__top-link mono-label" href="#top">
            <span aria-hidden="true">↑</span> Back to top
          </a>
        </p>
      </div>
    </section>
  );
}
