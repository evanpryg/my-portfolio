"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * `prefers-reduced-motion`, but false until mounted. The server cannot know the
 * preference, so reading it during the first render causes a hydration mismatch.
 */
export function useMotionPreference() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}
