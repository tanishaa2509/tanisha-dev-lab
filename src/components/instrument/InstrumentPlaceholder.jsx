// Static stand-in. Next step replaces this with the React Three Fiber canvas,
// keeping the same outer .instrument-stage box so the layout doesn't change.

import { projects } from "../../data/projects";

const MODULES = projects.map((p, i) => `M${i + 1} · ${p.name}`);

export default function InstrumentPlaceholder() {
  return (
    <div
      className="instrument-stage"
      role="img"
      aria-label="Placeholder for the interactive 3D instrument with three project modules"
    >
      <span
        className="instrument-stage__tick instrument-stage__tick--tl"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--tr"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--bl"
        aria-hidden="true"
      />
      <span
        className="instrument-stage__tick instrument-stage__tick--br"
        aria-hidden="true"
      />

      <p className="instrument-stage__label mono-label">
        Instrument · 3D mounts here
      </p>

      <ul className="instrument-stage__stack" aria-hidden="true">
        {MODULES.map((m) => (
          <li key={m} className="instrument-stage__module mono-label">
            {m}
          </li>
        ))}
      </ul>

      <div className="instrument-stage__plate" aria-hidden="true" />
    </div>
  );
}
