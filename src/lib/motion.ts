import type { Transition, Variants } from "framer-motion";

/** One shared editorial ease curve for every motion in the site. */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const editorialTransition: Transition = {
  duration: 0.75,
  ease: EDITORIAL_EASE,
};

export const imageRevealTransition: Transition = {
  duration: 0.9,
  ease: EDITORIAL_EASE,
};

export const imageSettleTransition: Transition = {
  duration: 1.15,
  ease: EDITORIAL_EASE,
};

export const tabIndicatorTransition: Transition = {
  duration: 0.35,
  ease: EDITORIAL_EASE,
};

export const drawerTransition: Transition = {
  duration: 0.45,
  ease: EDITORIAL_EASE,
};

export const editorialViewport = { once: true, amount: "some" as const };

export const lineReveal: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: editorialTransition },
};

export const softFadeUp: Variants = {
  hidden: { y: 16, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: editorialTransition },
};

export const staggerGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
