import { useEffect } from "react";

/**
 * Fades in every [data-reveal] element inside the container as it scrolls
 * into view. State lives in a separate data-revealed attribute that React
 * never renders, so re-renders don't reset it.
 */
export function useScrollReveal(containerRef, deps) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    container.querySelectorAll('[data-reveal]:not([data-revealed="true"])').forEach((element) => {
      element.setAttribute("data-revealed", "false");
      observer.observe(element);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
