import { useState } from "react";
import { PanelHead, PanelLinks, SpecList } from "./shared";

export default function ThreatShieldPanel({ project }) {
  const [activeId, setActiveId] = useState(project.layers[0].id);
  const active = project.layers.find((l) => l.id === activeId) ?? project.layers[0];

  return (
    <article
      id={project.id}
      className="panel panel--ts"
      aria-labelledby={`${project.id}-title`}
      tabIndex={-1}
    >
      <span className="panel__bg" data-parallax aria-hidden="true" />
      <span className="panel__rule" data-rule aria-hidden="true" />

      <div className="panel__grid">
        <div className="panel__copy">
          <PanelHead project={project} />
          <p className="panel__desc" data-reveal="head">
            {project.description}
          </p>
          <SpecList project={project} />
          <p className="ts-verify mono-label" data-reveal="head">
            <span className="ts-verify__dot" aria-hidden="true" />
            {project.verification}
          </p>
          <PanelLinks project={project} />
        </div>

        <figure className="panel__visual ts" data-reveal="visual">
          <figcaption className="mono-label ts__cap">
            Conceptual architecture · Phase 1 (implemented)
          </figcaption>

          <ol className="ts__layers">
            {project.layers.map((layer, i) => (
              <li key={layer.id}>
                <button
                  type="button"
                  className="ts__layer"
                  aria-pressed={activeId === layer.id}
                  aria-controls="ts-detail"
                  onClick={() => setActiveId(layer.id)}
                >
                  <span className="ts__idx" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ts__name">{layer.label}</span>
                  <span className="ts__badge mono-label">Implemented</span>
                </button>
              </li>
            ))}
          </ol>

          <div id="ts-detail" className="ts__detail" aria-live="polite">
            <p className="mono-label">{active.label}</p>
            <p className="ts__note">{active.note}</p>
            <ul className="ts__items">
              {active.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="ts__planned" role="group" aria-label="Planned work, not implemented">
            <p className="ts__planned-head">
              <span className="mono-label">Planned</span>
              <span className="mono-label ts__planned-flag">Not implemented</span>
            </p>
            <ul className="ts__planned-list">
              {project.planned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </article>
  );
}
