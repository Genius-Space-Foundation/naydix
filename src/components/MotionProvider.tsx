"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { editorialTransition } from "@/lib/motion";

/**
 * Respects the user's reduced-motion setting and applies the shared editorial
 * easing as the default transition for every Framer Motion element.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={editorialTransition}>
      {children}
    </MotionConfig>
  );
}
