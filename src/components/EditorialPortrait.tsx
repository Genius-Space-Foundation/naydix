"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import {
  editorialViewport,
  imageRevealTransition,
  imageSettleTransition,
} from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

const CLOSED = { clipPath: "inset(8% 0% 0% 0%)" };
const OPEN = { clipPath: "inset(0% 0% 0% 0%)" };

/**
 * Portrait wrapper with an editorial curtain reveal and a slow image settle.
 * `priority` images animate on mount; all others animate once when scrolled into view.
 * The image uses `object-top` so faces, brows, hairlines and installs are not cropped.
 */
export default function EditorialPortrait({
  src,
  alt,
  sizes,
  priority = false,
  className,
  imageClassName,
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  children?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const animateOnView = !priority && !reduceMotion;
  const snap = Boolean(reduceMotion);

  return (
    <motion.div
      data-portrait-reveal=""
      className={cn("relative overflow-hidden", className)}
      initial={reduceMotion ? false : CLOSED}
      animate={priority || snap ? OPEN : undefined}
      whileInView={animateOnView ? OPEN : undefined}
      viewport={animateOnView ? editorialViewport : undefined}
      transition={reduceMotion ? { duration: 0 } : imageRevealTransition}
    >
      <motion.div
        data-portrait-settle=""
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.07 }}
        animate={priority || snap ? { scale: 1 } : undefined}
        whileInView={animateOnView ? { scale: 1 } : undefined}
        viewport={animateOnView ? editorialViewport : undefined}
        transition={reduceMotion ? { duration: 0 } : imageSettleTransition}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover object-top", imageClassName)}
        />
      </motion.div>
      {children}
    </motion.div>
  );
}
