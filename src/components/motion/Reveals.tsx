"use client";

import { inView } from "motion/react";
import { useEffect } from "react";

export function Reveals() {
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    // Leave restored scroll positions and deep links untouched.
    const pending = Array.from(targets).filter((item) => {
      if (item.dataset.seen) return false;
      if (item.getBoundingClientRect().top >= innerHeight) return true;
      item.dataset.seen = "true";
      return false;
    });
    return inView(pending, (item) => {
      item.setAttribute("data-seen", "true");
      if (reduced.matches || item.matches(":focus-within, :target")) return;
      item.setAttribute("data-enter", "");
      // Clear the trigger even if a focus or preference change cancels the animation.
      requestAnimationFrame(() => {
        const animations = item.getAnimations({ subtree: true });
        Promise.allSettled(
          animations.map((animation) => animation.finished),
        ).then(() => {
          item.removeAttribute("data-enter");
        });
      });
    });
  }, []);
  return null;
}
