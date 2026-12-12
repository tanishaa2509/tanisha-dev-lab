import { useEffect } from "react";

/**
 * Pointer-driven tilt that never touches React state.
 * It writes CSS variables on the element (--rx, --ry, --nx, --mx, --my) and CSS does the
 * smoothing, so a mouse move costs one rAF-batched style write and no re-render.
 *
 *  - mouse:      tilt follows the cursor while it is over the element
 *  - touch/pen:  a tap nudges the card toward the tap point, then it settles back.
 *                No drag tracking, so vertical page scrolling is never intercepted.
 *  - reduced motion: does nothing (checked live, so toggling the OS setting works)
 */
export default function usePortraitTilt(ref, { max = 8 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let settle = 0;
    let pending = null;

    const write = () => {
      raf = 0;
      if (!pending) return;
      const { nx, ny } = pending; // each in -0.5 … 0.5
      el.style.setProperty("--ry", `${(nx * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-ny * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--nx", (nx * 2).toFixed(3)); // unitless -1 … 1 (for shadow shift)
      el.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
    };

    const aim = (e) => {
      const r = el.getBoundingClientRect();
      pending = {
        nx: Math.min(0.5, Math.max(-0.5, (e.clientX - r.left) / r.width - 0.5)),
        ny: Math.min(0.5, Math.max(-0.5, (e.clientY - r.top) / r.height - 0.5)),
      };
      if (!raf) raf = requestAnimationFrame(write);
    };

    const rest = () => {
      window.clearTimeout(settle);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      pending = null;
      el.removeAttribute("data-active");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--nx");
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    };

    const onMove = (e) => {
      if (reduce.matches || e.pointerType !== "mouse") return;
      el.setAttribute("data-active", "");
      aim(e);
    };

    const onDown = (e) => {
      if (reduce.matches || e.pointerType === "mouse") return;
      el.setAttribute("data-active", "");
      aim(e);
      window.clearTimeout(settle);
      settle = window.setTimeout(rest, 900);
    };

    // Touch pointers "leave" the instant a finger lifts, which would cancel the nudge
    // before it is seen; only a real mouse leaving resets it. A scroll gesture fires
    // pointercancel, which settles the card at once.
    const onLeave = (e) => {
      if (e.pointerType === "mouse") rest();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", rest);
    el.addEventListener("pointerdown", onDown);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", rest);
      el.removeEventListener("pointerdown", onDown);
      rest();
    };
  }, [ref, max]);
}
