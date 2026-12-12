import { projects } from "../../data/projects";
import { getStructure } from "./moduleConfig";

export default function InstrumentOverlay({
  selectedId,
  hoveredId,
  layersOn,
  activePartId,
  compact,
  onSelect,
  onReset,
  onToggleLayers,
  onHover,
  onPartActive,
}) {
  const selected = projects.find((p) => p.id === selectedId) ?? null;
  const hovered = projects.find((p) => p.id === hoveredId) ?? null;
  const focus = selected ?? hovered;
  const structure = selected ? getStructure(selected) : null;
  const activePart =
    structure?.parts.find((p) => p.id === activePartId) ?? null;

  return (
    <div className="inst-overlay">
      <div
        className="inst-card"
        data-iso={selected ? "true" : "false"}
        aria-live={selected ? "polite" : "off"}
      >
        {focus ? (
          <>
            <p className="mono-label inst-card__kicker">
              {focus.index} · {focus.kind}
            </p>
            <p className="inst-card__title">{focus.name}</p>
            <p className="inst-card__text">{focus.tagline}</p>
            <span className="status-chip" data-tone={focus.status.tone}>
              {focus.status.label}
            </span>

            {selected && (
              <a className="inst-go" href={`#${selected.id}`}>
                Inspect panel <span aria-hidden="true">↓</span>
              </a>
            )}

            {structure && (
              <>
                <p className="mono-label inst-card__kicker inst-card__heading">
                  {structure.heading}
                </p>
                <ol className="inst-parts">
                  {structure.parts.map((part, i) => (
                    <li key={part.id}>
                      <button
                        type="button"
                        className="inst-part"
                        data-active={activePartId === part.id}
                        onMouseEnter={() => onPartActive(part.id)}
                        onMouseLeave={() => onPartActive(null)}
                        onFocus={() => onPartActive(part.id)}
                        onBlur={() => onPartActive(null)}
                        onClick={() => onPartActive(part.id)}
                      >
                        <span aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{part.label}</span>
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="inst-part-note">
                  {activePart ? (
                    <>
                      <strong>{activePart.label}.</strong> {activePart.note}
                    </>
                  ) : compact ? (
                    "Tap a part for detail."
                  ) : (
                    "Hover a part for detail."
                  )}
                </p>
              </>
            )}
          </>
        ) : (
          <>
            <p className="mono-label inst-card__hint">
              {compact
                ? "Tap a module to isolate it"
                : "Hover to preview · click to isolate"}
            </p>
            <p className="inst-card__legend mono-label">
              {projects.map((p) => `${p.index} ${p.name}`).join(" · ")}
            </p>
          </>
        )}
      </div>

      <div className="inst-bar" role="toolbar" aria-label="Instrument controls">
        <div className="inst-bar__group">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              className="inst-btn inst-chip"
              aria-pressed={selectedId === p.id}
              onClick={() => (selectedId === p.id ? onReset() : onSelect(p.id))}
              onMouseEnter={() => onHover(p.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(p.id)}
              onBlur={() => onHover(null)}
            >
              <span className="inst-chip__idx">{p.index}</span>
              <span className="inst-chip__name">{p.name}</span>
            </button>
          ))}
        </div>

        <div className="inst-bar__group">
          <button
            type="button"
            className="inst-btn inst-toggle"
            aria-pressed={layersOn}
            onClick={onToggleLayers}
          >
            Layers
          </button>
          {selected && (
            <button type="button" className="inst-btn" onClick={onReset}>
              <span aria-hidden="true">←</span> Bench
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
