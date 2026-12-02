"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/** Loads only the small DOM animation feature set. Components use `m.*`. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
