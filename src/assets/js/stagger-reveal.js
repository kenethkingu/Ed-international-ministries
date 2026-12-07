import { canAnimate, observeOnce } from "./reveal.js";

const SHOWN_CLASS = "is-in";
const ANIMATING_CLASS = "is-animating";

const GROUPS = [
  { selector: ".section-head .rule, .about .rule", pending: "rule--draw", settle: (node) => node },
  { selector: "[data-stagger]", pending: "stagger--pending", settle: (node) => node.lastElementChild },
  { selector: "[data-closing]", pending: "closing--pending", settle: (node) => node },
];

function play(node, group) {
  const target = group.settle(node) ?? node;
  node.classList.add(ANIMATING_CLASS, SHOWN_CLASS);
  target.addEventListener("transitionend", () => node.classList.remove(ANIMATING_CLASS), { once: true });
}

export function initStaggerReveal() {
  if (!canAnimate()) {
    return;
  }
  const owners = new Map();
  for (const group of GROUPS) {
    for (const node of document.querySelectorAll(group.selector)) {
      node.classList.add(group.pending);
      owners.set(node, group);
    }
  }
  observeOnce(owners.keys(), (node) => play(node, owners.get(node)));
}
