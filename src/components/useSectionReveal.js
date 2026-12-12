import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * One calm reveal per section. Marks elements with `data-reveal` (fade + short rise,
 * staggered) and an optional `data-rail` element whose height is drawn by scroll.
 * Everything lives inside matchMedia("no-preference"), so with reduced motion
 * nothing runs and the content is simply visible.
 */
export default function useSectionReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);
        const items = q("[data-reveal]");
        if (!items.length) return;
        const section = items[0].closest("section");

        gsap.from(items, {
          y: 14,
          opacity: 0,
          duration: 0.4,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });

        const rail = q("[data-rail]");
        if (rail.length) {
          gsap.fromTo(
            rail,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: section, start: "top 70%", end: "bottom 70%", scrub: true },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope }
  );
}
