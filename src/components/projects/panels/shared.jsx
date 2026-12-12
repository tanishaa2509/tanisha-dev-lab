// Small pieces shared by all three panels. `data-reveal` attributes are the
// hooks the GSAP timeline in ProjectPanels.jsx looks for.

export function PanelHead({ project }) {
  return (
    <>
      <header className="panel__head" data-reveal="head">
        <p className="mono-label panel__kicker">
          <span className="panel__idx">{project.index}</span>
          <span>{project.kind}</span>
        </p>
        <span className="status-chip" data-tone={project.status.tone}>
          {project.status.label}
        </span>
      </header>
      <h3 className="panel__title" id={`${project.id}-title`} data-reveal="title">
        {project.name}
      </h3>
      <p className="panel__tagline" data-reveal="head">
        {project.tagline}
      </p>
    </>
  );
}

// The scannable 4-line spec: Problem · Role · Stack · Outcome
export function SpecList({ project }) {
  const { spec, stack } = project;
  return (
    <dl className="pspec" data-reveal="spec">
      <div className="pspec__row">
        <dt className="mono-label">Problem</dt>
        <dd>{spec.problem}</dd>
      </div>
      <div className="pspec__row">
        <dt className="mono-label">Role</dt>
        <dd>{spec.role}</dd>
      </div>
      <div className="pspec__row">
        <dt className="mono-label">Stack</dt>
        <dd>
          <ul className="tags">
            {stack.map((s) => (
              <li className="tag" key={s}>
                {s}
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div className="pspec__row">
        <dt className="mono-label">Outcome</dt>
        <dd>{spec.outcome}</dd>
      </div>
    </dl>
  );
}

export function ScopeNote({ children }) {
  return (
    <p className="panel__note" role="note" data-reveal="head">
      <strong className="mono-label">Scope</strong> {children}
    </p>
  );
}

// The repository button only renders when a real URL exists in the data.
export function PanelLinks({ project }) {
  const { repo } = project.links;
  return (
    <div className="panel__links" data-reveal="head">
      {repo && (
        <a className="btn btn--outline btn--sm" href={repo} target="_blank" rel="noopener noreferrer">
          View repository <span aria-hidden="true">↗</span>
        </a>
      )}
      <a className="panel__back mono-label" href="#top">
        <span aria-hidden="true">↑</span> Back to instrument
      </a>
    </div>
  );
}
