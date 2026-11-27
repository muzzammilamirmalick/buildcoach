// True when the user has asked their device for less motion.
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Scrolls something into view, smoothly unless the user wants less motion.
export function scrollToElement(element) {
  if (element) {
    element.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }
}
