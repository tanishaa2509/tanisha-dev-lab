import profilePhoto from "../assets/profile.webp";
import { lazy, Suspense } from "react";
import { profile } from "../data/profile";
import InstrumentPlaceholder from "./instrument/InstrumentPlaceholder";
import InstrumentBoundary from "./instrument/InstrumentBoundary";
import "./Hero.css";

// The 3D code (three + r3f) becomes its own chunk, so the hero text paints first.
const Instrument = lazy(() => import("./instrument/Instrument"));

export default function Hero() {
  return (
    <section id="top" className="hero grid-bg" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__identity">
            <img
              className="hero__profile-photo"
              src={profilePhoto}
              alt="Portrait of Tanisha Aamga"
              width="88"
              height="88"
            />
            <span className="mono-label">TANISHA AAMGA · SOFTWARE ENGINEER</span>
          </div>
          <p className="eyebrow hero__eyebrow">
            <span className="hero__eyebrow-mark" aria-hidden="true" />
            {profile.credential}
          </p>

          <h1 id="hero-title" className="hero__title">
            {profile.headline}
          </h1>

          <p className="hero__lede">{profile.valueProp}</p>

          <dl className="spec">
            {profile.heroSpec.map((row) => (
              <div className="spec__row" key={row.label}>
                <dt className="mono-label">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#threatshield">
              Open the lab <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn--outline" href="#contact">
              Contact
            </a>
          </div>
        </div>

        <div className="hero__stage">
          {/* Same .instrument-stage box in all three states, so nothing shifts */}
          <InstrumentBoundary fallback={<InstrumentPlaceholder />}>
            <Suspense fallback={<InstrumentPlaceholder />}>
              <Instrument />
            </Suspense>
          </InstrumentBoundary>
        </div>
      </div>
    </section>
  );
}

