import { useState } from "react";
import { PanelHead, PanelLinks, ScopeNote, SpecList } from "./shared";

const STATE_LABEL = { ui: "UI built", unbuilt: "Not built" };

// Illustrative map, tagged by module so selecting a module spotlights its layer.
// The heatmap module has no implementation in the source, so it is drawn as a
// dashed outline only (a concept marker), never as a filled "live" layer.
function SafetyMap({ focus }) {
  const on = (id) => focus === id;
  return (
    <svg
      className="sh__map"
      viewBox="0 0 160 110"
      data-focus={focus ?? undefined}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="160" height="110" className="sh-bg" />
      <polygon points="76,70 116,68 118,92 78,94" className="sh-park" />
      {[15, 45, 70, 95, 120, 145].map((x) => (
        <line key={`x${x}`} x1={x} y1="0" x2={x} y2="110" className="sh-street" />
      ))}
      {[15, 40, 65, 95].map((y) => (
        <line key={`y${y}`} x1="0" y1={y} x2="160" y2={y} className="sh-street" />
      ))}

      <g className="sh-el" data-on={on("heatmap")}>
        <circle cx="48" cy="28" r="22" className="sh-zone" />
        <circle cx="112" cy="72" r="24" className="sh-zone" />
        <circle cx="130" cy="30" r="13" className="sh-zone" />
      </g>

      <g className="sh-el" data-on={on("route")}>
        <path d="M15 95 L15 40 L70 40 L70 15 L145 15" className="sh-route-a" />
        <path d="M15 95 L70 95 L70 65 L120 65 L120 40 L145 40 L145 15" className="sh-route-case" />
        <path d="M15 95 L70 95 L70 65 L120 65 L120 40 L145 40 L145 15" className="sh-route-b" />
        <circle cx="15" cy="95" r="3" className="sh-pin" />
        <rect x="142" y="12" width="6" height="6" className="sh-end" />
      </g>

      <g className="sh-el" data-on={on("guardian")}>
        {[25, 35, 45, 55].map((x) => (
          <circle key={x} cx={x} cy="95" r="1.3" className="sh-pin" />
        ))}
      </g>

      <g className="sh-el" data-on={on("alerts")}>
        <polygon points="50,22 55,31 45,31" className="sh-alert" />
        <polygon points="112,52 117,61 107,61" className="sh-alert" />
        <polygon points="30,70 35,79 25,79" className="sh-alert" />
      </g>

      <g className="sh-el" data-on={on("sos")}>
        <rect x="128" y="94" width="26" height="11" rx="1" className="sh-sos-box" />
        <text x="141" y="101.6" textAnchor="middle" className="sh-sos-text">SOS</text>
      </g>

      <g className="sh-el" data-on={on("score")}>
        <rect x="5" y="4" width="36" height="11" className="sh-score-box" />
        <text x="9" y="11.6" className="sh-score-text">SCORE</text>
      </g>
    </svg>
  );
}

export default function SafeHerPanel({ project }) {
  const [focus, setFocus] = useState(null);
  const active = project.modules.find((m) => m.id === focus) ?? null;

  return (
    <article
      id={project.id}
      className="panel panel--sh"
      aria-labelledby={`${project.id}-title`}
      tabIndex={-1}
    >
      <span className="panel__bg" data-parallax aria-hidden="true" />
      <span className="panel__rule" data-rule aria-hidden="true" />

      <div className="panel__grid sh">
        <div className="sh__intro">
          <PanelHead project={project} />
          <p className="panel__desc" data-reveal="head">
            {project.description}
          </p>
          <ScopeNote>{project.limitation}</ScopeNote>
          <PanelLinks project={project} />
        </div>

        <div className="sh__spec">
          <SpecList project={project} />
        </div>

        <figure className="panel__visual sh__mapwrap" data-reveal="visual">
          <SafetyMap focus={focus} />
          <figcaption className="mono-label sh__legend">
            <span><i className="sh__key sh__key--b" aria-hidden="true" /> Sample route</span>
            <span><i className="sh__key sh__key--a" aria-hidden="true" /> Alternative</span>
            <span><i className="sh__key sh__key--h" aria-hidden="true" /> Heatmap concept (not built)</span>
            <span>Illustrative diagram, not a screenshot</span>
          </figcaption>
        </figure>

        <div className="sh__matrix-wrap">
          <p className="mono-label panel__sub" data-reveal="head">
            Prototype module matrix
          </p>
          <ul className="sh__matrix">
            {project.modules.map((m, i) => (
              <li key={m.id} data-reveal="item">
                <button
                  type="button"
                  className="sh__cell"
                  data-state={m.state}
                  aria-pressed={focus === m.id}
                  onClick={() => setFocus((f) => (f === m.id ? null : m.id))}
                >
                  <span className="mono-label sh__cell-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sh__cell-name">{m.label}</span>
                  <span className="mono-label sh__cell-state">{STATE_LABEL[m.state]}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="sh__note" aria-live="polite">
            {active
              ? active.note
              : "Select a module to see what exists in the source and to spotlight it on the map."}
          </p>
        </div>

        <div className="sh__views">
          <p className="mono-label panel__sub" data-reveal="head">
            Routed views in the source
          </p>
          <ul className="tags">
            {project.views.map((v) => (
              <li className="tag" key={v} data-reveal="item">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
