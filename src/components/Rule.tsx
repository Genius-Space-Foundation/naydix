"use client";

import { motion } from "framer-motion";
import { editorialTransition, editorialViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Warm beige hairline that draws from left to right once when scrolled into view. */
export default function Rule({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      data-reveal=""
      className={cn("h-px w-full origin-left bg-beige", className)}
      initial={reduceMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      animate={reduceMotion ? { scaleX: 1 } : undefined}
      viewport={editorialViewport}
      transition={reduceMotion ? { duration: 0 } : editorialTransition}
    />
  );
}
