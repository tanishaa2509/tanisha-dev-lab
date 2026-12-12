import { useRef } from "react";
import { experience } from "../../data/experience";
import useSectionReveal from "../useSectionReveal";
import "./Experience.css";

export default function Experience() {
  const root = useRef(null);
  useSectionReveal(root);

  return (
    <section id="experience" ref={root} className="xp" aria-labelledby="experience-title">
      <div className="container">
        <div className="xp__intro" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Internship at ISRO RRSC-North</h2>
        </div>

        <ol className="xp__timeline">
          {experience.map((job) => (
            <li className="xp__entry" key={job.id}>
              <p className="xp__when mono-label" data-reveal>
                <span>{job.periodShort}</span>
                <span className="xp__when-sub">Internship</span>
              </p>

              <div className="xp__rail" aria-hidden="true">
                <span className="xp__node" />
                <span className="xp__line">
                  <span className="xp__line-fill" data-rail />
                </span>
              </div>

              <article className="xp__card" aria-labelledby={`${job.id}-org`} data-reveal>
                <header className="xp__head">
                  <h3 id={`${job.id}-org`} className="xp__org">
                    {job.organization}
                  </h3>
                  <p className="xp__role">{job.role}</p>
                </header>

                <dl className="xp__meta">
                  <div className="xp__meta-row">
                    <dt className="mono-label">Duration</dt>
                    <dd>{job.period}</dd>
                  </div>
                  <div className="xp__meta-row">
                    <dt className="mono-label">Project</dt>
                    <dd>
                      <a className="xp__link" href={job.project.href}>
                        {job.project.name} <span aria-hidden="true">↓</span>
                      </a>
                    </dd>
                  </div>
                </dl>

                <p className="xp__summary">{job.summary}</p>

                <div className="xp__split">
                  <section className="xp__block" aria-labelledby={`${job.id}-work`}>
                    <p className="mono-label xp__block-label" id={`${job.id}-work`}>
                      Practical work
                    </p>
                    <p className="xp__block-head">{job.work.heading}</p>
                    <ul className="xp__list">
                      {job.work.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>

                  <section
                    className="xp__block xp__block--exposure"
                    aria-labelledby={`${job.id}-exposure`}
                  >
                    <p className="xp__block-top">
                      <span className="mono-label xp__block-label" id={`${job.id}-exposure`}>
                        Learning exposure
                      </span>
                      <span className="mono-label xp__flag">Not built by me</span>
                    </p>
                    <ul className="xp__list xp__list--open">
                      {job.exposure.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="xp__note">{job.exposure.note}</p>
                  </section>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
