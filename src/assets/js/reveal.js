const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PENDING_CLASS = "reveal";
const SHOWN_CLASS = "is-visible";
const OBSERVER_OPTIONS = { rootMargin: "0px 0px -10% 0px" };

export function canAnimate() {
  return "IntersectionObserver" in globalThis && !globalThis.matchMedia(REDUCED_MOTION).matches;
}

export function observeOnce(nodes, onShow, options = OBSERVER_OPTIONS) {
  const observer = new IntersectionObserver((entries, self) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        onShow(entry.target);
        self.unobserve(entry.target);
      }
    }
  }, options);
  for (const node of nodes) {
    observer.observe(node);
  }
}

export function observeReveal(nodes) {
  if (!canAnimate()) {
    return;
  }
  for (const node of nodes) {
    node.classList.add(PENDING_CLASS);
  }
  observeOnce(nodes, (node) => node.classList.add(SHOWN_CLASS));
}
