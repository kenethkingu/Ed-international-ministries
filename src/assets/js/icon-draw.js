import { canAnimate, observeOnce } from "./reveal.js";

const PENDING_CLASS = "draw--pending";
const SHOWN_CLASS = "is-in";
const ANIMATING_CLASS = "is-animating";
const OBSERVER_OPTIONS = { threshold: 0.3 };

function play(grid) {
  grid.classList.add(ANIMATING_CLASS, SHOWN_CLASS);
  const last = grid.lastElementChild?.querySelector(".pillar__label");
  (last ?? grid).addEventListener("transitionend", () => grid.classList.remove(ANIMATING_CLASS), { once: true });
}

export function initIconDraw() {
  if (!canAnimate()) {
    return;
  }
  const grids = document.querySelectorAll("[data-about-pillars]");
  for (const grid of grids) {
    grid.classList.add(PENDING_CLASS);
  }
  observeOnce(grids, play, OBSERVER_OPTIONS);
}
