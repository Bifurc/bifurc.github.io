import { useEffect, useRef, useState, type RefObject } from "react";

/** True once the element has scrolled into view (and stays true). */
export function useInView<T extends Element>(
  options: IntersectionObserverInit = { threshold: 0.2 },
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return [ref, inView];
}

/**
 * How far a tall element has scrolled past the top of the viewport, 0 to 1, written to its `--p` CSS
 * variable every frame it is on screen. Children animate with `calc(var(--p) ...)`, so scrolling never
 * re-renders React. `onProgress` is for the few things CSS can't do (switching the active step).
 */
export function useScrollProgress<T extends HTMLElement>(
  mode: "sticky" | "pass" | "center" = "sticky",
  onProgress?: (p: number) => void,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // sticky: 0 when the element's top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
      // pass: 0 when its top enters at the bottom of the viewport, 1 when its top reaches the viewport top.
      // center: how much of the element has passed the middle of the viewport.
      const p =
        mode === "sticky"
          ? -rect.top / Math.max(1, rect.height - vh)
          : mode === "pass"
            ? (vh - rect.top) / Math.max(1, vh)
            : (vh / 2 - rect.top) / Math.max(1, rect.height);
      const clamped = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", clamped.toFixed(4));
      callback.current?.(clamped);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mode]);

  return ref;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * A step counter for looping demos: 0, 1, … count-1, then around again, advancing every `ms` while
 * `active` (usually "in view") and holding still for people who prefer reduced motion.
 */
export function useLoop(count: number, ms: number, active: boolean) {
  const [step, setStep] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!active || reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => clearInterval(id);
  }, [active, reduced, count, ms]);
  return reduced ? count - 1 : step;
}
