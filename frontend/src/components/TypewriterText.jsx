import { useEffect, useState } from "react";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TypewriterText({ phrases }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0] || "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length < 2 || prefersReducedMotion()) return undefined;

    const phrase = phrases[index % phrases.length];
    const delay = deleting ? 45 : text === phrase ? 1400 : 85;
    const timer = setTimeout(() => {
      if (deleting) {
        if (text) setText(text.slice(0, -1));
        else {
          setDeleting(false);
          setIndex((i) => (i + 1) % phrases.length);
        }
      } else if (text === phrase) {
        setDeleting(true);
      } else {
        setText(phrase.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [deleting, index, phrases, text]);

  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="hero-cursor ml-1 inline-block h-[0.85em] w-[0.08em] translate-y-0.5 bg-accent align-baseline" />
      </span>
    </>
  );
}
