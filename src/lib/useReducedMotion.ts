"use client";

import { useEffect, useState } from "react";

/**
 * Hydration-safe reduced-motion flag.
 *
 * Returns false on the server and on the first client render, then switches to
 * the user's real setting after mount. This keeps server and client markup the
 * same while CSS `prefers-reduced-motion` rules keep content visible at once.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
