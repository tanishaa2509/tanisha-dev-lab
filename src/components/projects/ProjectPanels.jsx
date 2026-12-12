import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../../data/projects";
import ThreatShieldPanel from "./panels/ThreatShieldPanel";
import DeltaViewPanel from "./panels/DeltaViewPanel";
import SafeHerPanel from "./panels/SafeHerPanel";
import "./ProjectPanels.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Panel component per project id. Same ids as the 3D modules and the nav anchors.
const PANELS = {
  threatshield: ThreatShieldPanel,
  deltaview: DeltaViewPanel,
  safeher: SafeHerPanel,
};

export default function ProjectPanels() {
  const root = useRef(null);

  useGSAP(
    () => {
      // matchMedia: all motion lives inside "no-preference". If the visitor prefers
      // reduced motion, none of this runs and the content simply stays visible.
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".panel").forEach((panel) => {
          const q = gsap.utils.selector(panel);

          // One reveal per panel, when it is 80% down the viewport. Short, firm eases.
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: panel, start: "top 80%", once: true },
          });

          tl.from(q("[data-reveal='head']"), { y: 14, opacity: 0, duration: 0.4, stagger: 0.06 })
            .fromTo(
              q("[data-reveal='title']"),
              { clipPath: "inset(-10% 100% -10% 0%)" },
              { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.5, ease: "power2.inOut", clearProps: "clipPath" },
              0.05
            )
            .from(q(".pspec__row"), { x: -12, opacity: 0, duration: 0.3, stagger: 0.05 }, 0.2)
            .from(q("[data-reveal='visual']"), { y: 24, opacity: 0, duration: 0.6 }, 0.15)
            .from(q("[data-reveal='item']"), { y: 10, opacity: 0, duration: 0.3, stagger: 0.04 }, 0.35);

          // Thin progress rule across the top edge, scrubbed by scroll
          gsap.fromTo(
            q("[data-rule]"),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top 80%", end: "bottom 60%", scrub: true },
            }
          );
        });
      });

      // Subtle parallax on the measurement-grid layer: desktop only
      mm.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: { trigger: el.closest(".panel"), start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      });

      // Web fonts change text heights, so re-measure once they're ready
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      // Cleanup: reverts every tween and ScrollTrigger created above
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="projects" ref={root} className="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects__intro">
          <p className="eyebrow">Featured projects</p>
          <h2 id="projects-title">Three projects. What's built, what's planned.</h2>
          <p className="projects__lede">
            Each panel opens with a four-line spec. Status labels separate what is implemented from
            what is planned or prototyped.
          </p>
        </div>

        <div className="projects__list">
          {projects.map((project) => {
            const Panel = PANELS[project.id];
            return Panel ? <Panel key={project.id} project={project} /> : null;
          })}
        </div>
      </div>
    </section>
  );
}
