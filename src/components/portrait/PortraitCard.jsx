import { useRef } from "react";
import usePortraitTilt from "./usePortraitTilt";
import "./PortraitCard.css";

/**
 * Layered 3D portrait. One component for both places it is used, so the Hero
 * (variant="sm") and About (variant="lg") portraits are the same object at two scales.
 *
 *   <PortraitCard src={photo} alt="Tanisha Aamga" variant="lg" caption="About the engineer" />
 *
 * The photograph is shown as-is (object-fit: cover, 4:5 frame, anchored to the top
 * so faces are never cropped). Nothing is filtered, retouched or replaced.
 */
export default function PortraitCard({
  src,
  alt,
  variant = "lg", // "sm" | "lg"
  caption,
  width = 520,
  height = 650,
  priority = false, // true for above-the-fold (Hero)
}) {
  const scene = useRef(null);
  usePortraitTilt(scene, { max: variant === "sm" ? 6 : 8 });

  return (
    <figure className={`portrait portrait--${variant}`}>
      <div className="portrait__scene" ref={scene}>
        <span className="portrait__shadow" aria-hidden="true" />

        <div className="portrait__float">
          <div className="portrait__tilt">
            {/* Depth layers behind the photo: pure decoration */}
            <span className="portrait__plate portrait__plate--back" aria-hidden="true" />
            <span className="portrait__plate portrait__plate--mid" aria-hidden="true" />

            <div className="portrait__photo">
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                decoding="async"
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                draggable="false"
              />
              <span className="portrait__sheen" aria-hidden="true" />
            </div>

            <span className="portrait__ticks" aria-hidden="true" />
          </div>
        </div>
      </div>

      {caption && <figcaption className="portrait__caption mono-label">{caption}</figcaption>}
    </figure>
  );
}
