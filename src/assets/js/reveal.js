const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const PENDING_CLASS = "reveal";
const SHOWN_CLASS = "is-visible";
const OBSERVER_OPTIONS = { rootMargin: "0px 0px -10% 0px" };

function onIntersect(entries, observer) {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add(SHOWN_CLASS);
      observer.unobserve(entry.target);
    }
  }
}

export function observeReveal(nodes) {
  if (!("IntersectionObserver" in globalThis) || globalThis.matchMedia(REDUCED_MOTION).matches) {
    return;
  }
  const observer = new IntersectionObserver(onIntersect, OBSERVER_OPTIONS);
  for (const node of nodes) {
    node.classList.add(PENDING_CLASS);
    observer.observe(node);
  }
}
