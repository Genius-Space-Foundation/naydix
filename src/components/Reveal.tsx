"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { editorialTransition, editorialViewport } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      viewport={editorialViewport}
      transition={reduceMotion ? { duration: 0 } : { ...editorialTransition, delay }}
    >
      {children}
    </motion.div>
  );
}
