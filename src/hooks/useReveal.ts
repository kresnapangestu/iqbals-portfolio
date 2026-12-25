import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const STEP_MS = 70;

/**
 * Reveals every `[data-reveal-step]` inside the element, once, as it enters the
 * viewport. Steps arriving together follow each other.
 *
 * Markup ships finished and the starting state is applied here, so crawlers,
 * failed bundles, and reduced motion all get the complete page. Steps already
 * on screen are left alone rather than hidden after the visitor has seen them.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(): RefObject<T> {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const steps = [
      ...root.querySelectorAll<HTMLElement>("[data-reveal-step]"),
    ].filter((step) => step.getBoundingClientRect().top >= window.innerHeight);

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            const step = target as HTMLElement;
            step.style.setProperty("--reveal-delay", `${index * STEP_MS}ms`);
            step.dataset.reveal = "shown";
            observer.unobserve(step);
          });
      },
      // The open top edge counts "already scrolled past" as arrived, so a jump
      // to an anchor never strands the content above it.
      { rootMargin: "100000px 0px -8% 0px" },
    );

    steps.forEach((step) => {
      step.dataset.reveal = "hidden";
      observer.observe(step);
    });

    return () => {
      observer.disconnect();
      steps.forEach((step) => delete step.dataset.reveal);
    };
  }, []);

  return ref;
}
