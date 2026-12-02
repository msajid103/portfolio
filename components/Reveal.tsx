"use client";

import { useEffect, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";

/** One shared observer for every reveal on the page. */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
  }
  return observer;
}

type Props = { children: React.ReactNode; delay?: number; className?: string };

/** Fade-and-rise when scrolled into view (CSS transition, see .reveal in globals.css). */
export function Reveal({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = getObserver();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return (
    <div ref={ref} data-reveal className={`reveal ${className}`} style={{ "--rd": `${delay}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** Lifts its child slightly on hover. */
export function Lift({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.div className={className} whileHover={reduce ? undefined : { y: -6 }} transition={{ duration: 0.25 }}>
      {children}
    </m.div>
  );
}
