import { useRef, useState } from "react";
import { PanelHead, PanelLinks, ScopeNote, SpecList } from "./shared";

const clamp = (v) => Math.min(100, Math.max(0, v));

// One illustrative scene, drawn twice (pre / post). Not real imagery.
function Scene({ variant, boundary, detections }) {
  const post = variant === "post";
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="160" height="100" className="sv-bg" />
      <polygon points="8,8 62,6 66,44 12,48" className="sv-f1" />
      <polygon points="70,8 120,10 118,40 72,42" className={post ? "sv-bare" : "sv-f2"} />
      <polygon points="10,54 58,52 60,92 14,94" className="sv-f3" />
      <polygon points="66,50 112,48 118,90 70,92" className="sv-f1" />
      <polygon points="124,12 154,10 152,50 126,46" className="sv-f3" />
      <path d="M0 46 C30 40 50 52 80 46 S130 50 160 44" className="sv-water" />
      <path d="M0 96 L160 70" className="sv-road" />

      <rect x="128" y="60" width="8" height="6" className="sv-built" />
      <rect x="140" y="64" width="7" height="6" className="sv-built" />
      <rect x="132" y="74" width="9" height="7" className="sv-built" />
      {post && (
        <>
          <rect x="84" y="56" width="16" height="10" className="sv-built" />
          <rect x="100" y="70" width="12" height="9" className="sv-built" />
          <rect x="144" y="74" width="8" height="7" className="sv-built" />
        </>
      )}

      {boundary && <polygon points="20,18 118,14 146,44 140,88 56,92 16,66" className="sv-boundary" />}

      {post && detections && (
        <g className="sv-detect">
          <polygon points="70,8 120,10 118,40 72,42" />
          <rect x="82" y="54" width="20" height="14" />
          <rect x="98" y="68" width="16" height="13" />
          <rect x="142" y="72" width="12" height="11" />
          <text x="74" y="17">D1</text>
          <text x="84" y="52">D2</text>
          <text x="100" y="66">D3</text>
          <text x="144" y="70">D4</text>
        </g>
      )}
    </svg>
  );
}

export default function DeltaViewPanel({ project }) {
  const [pos, setPos] = useState(50);
  const [boundary, setBoundary] = useState(true);
  const [detections, setDetections] = useState(true);
  const viewer = useRef(null);
  const dragging = useRef(false);

  const moveTo = (e) => {
    const r = viewer.current.getBoundingClientRect();
    setPos(clamp(((e.clientX - r.left) / r.width) * 100));
  };

  const onDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e);
  };
  const onMove = (e) => {
    if (dragging.current) moveTo(e);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <article
      id={project.id}
      className="panel panel--dv"
      aria-labelledby={`${project.id}-title`}
      tabIndex={-1}
    >
      <span className="panel__bg" data-parallax aria-hidden="true" />
      <span className="panel__rule" data-rule aria-hidden="true" />

      <div className="panel__grid">
        {/* Visual first: on mobile the map is the first thing you see */}
        <div className="panel__visual dv" data-reveal="visual">
          <div
            ref={viewer}
            className="dv__viewer"
            style={{ "--pos": `${pos}%` }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <div className="dv__layer">
              <Scene variant="post" boundary={boundary} detections={detections} />
            </div>
            <div className="dv__layer dv__layer--pre">
              <Scene variant="pre" boundary={boundary} detections={detections} />
            </div>
            <span className="dv__tag dv__tag--pre mono-label">Pre-event</span>
            <span className="dv__tag dv__tag--post mono-label">Post-event</span>
            <span className="dv__handle" aria-hidden="true">
              <span className="dv__grip">◂▸</span>
            </span>
          </div>

          <label className="dv__range" style={{ "--pos": `${pos}%` }}>
            <span className="sr-only">Swipe position, pre-event to post-event</span>
            <input
              type="range"
              min="0"
              max="100"
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
            />
          </label>

          <div className="dv__toolbar" role="group" aria-label="Map layers">
            <button type="button" className="pbtn pbtn--dot" aria-pressed={boundary} onClick={() => setBoundary((v) => !v)}>
              Boundary
            </button>
            <button type="button" className="pbtn pbtn--coral" aria-pressed={detections} onClick={() => setDetections((v) => !v)}>
              Detections
            </button>
            <button type="button" className="pbtn" onClick={() => setPos(50)}>
              Reset swipe
            </button>
          </div>
          <p className="dv__caption mono-label">
            Illustrative SVG scene. Not real imagery or detection output.
          </p>

          <ol className="dv__steps">
            {project.pipeline.map((step, i) => (
              <li key={step.id} className="dv__step" data-reveal="item">
                <span className="mono-label dv__step-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="dv__step-name">{step.label}</span>
                <span className="dv__step-note">{step.note}</span>
              </li>
            ))}
          </ol>

          <p className="dv__fields">
            <span className="mono-label">Results readout fields</span>
            {project.resultFields.map((f) => (
              <span className="tag" key={f}>
                {f}
              </span>
            ))}
          </p>
        </div>

        <div className="panel__copy">
          <PanelHead project={project} />
          <p className="panel__desc" data-reveal="head">
            {project.description}
          </p>
          <SpecList project={project} />
          <ScopeNote>{project.limitation}</ScopeNote>

          <p className="mono-label panel__sub" data-reveal="head">
            Implemented in the frontend
          </p>
          <ul className="panel__list">
            {project.features.map((f) => (
              <li key={f} data-reveal="item">
                {f}
              </li>
            ))}
          </ul>
          <PanelLinks project={project} />
        </div>
      </div>
    </article>
  );
}
