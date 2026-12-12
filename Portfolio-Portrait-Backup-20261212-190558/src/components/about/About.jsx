import profilePhoto from "../../assets/profile.webp";
import { profile } from "../../data/profile";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="container about-section__inner">
        <div className="about-section__image-wrap">
          <img
            className="about-section__photo"
            src={profilePhoto}
            alt="Portrait of Tanisha Aamga"
            width="420"
            height="520"
            loading="lazy"
          />
          <span className="about-section__image-label mono-label">
            ABOUT THE ENGINEER
          </span>
        </div>

        <div className="about-section__content">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2 id="about-title">Building with curiosity and purpose.</h2>

          <p>
            I'm {profile.name}, a Computer Science Engineering student
            interested in backend engineering, application security and
            geospatial technology.
          </p>

          <p>
            I enjoy understanding how systems work, building practical
            projects and documenting the engineering decisions behind them.
          </p>

          <div className="about-section__focus">
            <span className="mono-label">CURRENT ENGINEERING FOCUS</span>
            <p>Python · FastAPI · React · PostgreSQL · Redis</p>
          </div>
        </div>
      </div>
    </section>
  );
}
