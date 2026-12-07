const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const ICON_SIZE = "40";

const SVG_ATTRIBUTES = {
  viewBox: "0 0 24 24",
  width: ICON_SIZE,
  height: ICON_SIZE,
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true",
  focusable: "false",
};

const PILLAR_PATHS = {
  cup: ["M7 4h10v3a5 5 0 0 1-10 0z", "M12 12v6M8 20h8"],
  leaves: ["M12 21V10", "M12 13c0-4 2.5-6.5 7-7 0 4-2.5 7-7 7zM12 16c0-3-2-5-6-5.5 0 3.5 2 5.5 6 5.5z"],
  waves: ["M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0", "M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"],
  book: ["M12 11c-2-1.5-5-2-8-2v10c3 0 6 .5 8 2 2-1.5 5-2 8-2V9c-3 0-6 .5-8 2zM12 11v10", "M12 2v6M9.5 4.5h5"],
  flame: [
    "M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5 1 2.5 2 2.5 0-3-1-6 1-9z",
    "M12 18.5a2 2 0 0 1-2-2c0-1.2 1-2 2-3.5 1 1.5 2 2.3 2 3.5a2 2 0 0 1-2 2z",
  ],
  dove: ["M20 5c-4 0-8 2-10 6-1-1-3-1.5-5-1 2 1 3 2.5 3.5 4.5L4 20c4-.5 7-2 9-4 4-.5 7-4 7-11z", "M10 11c1.5 0 3 .5 4 2"],
};

export function hasPillarIcon(name) {
  return Object.hasOwn(PILLAR_PATHS, name);
}

export function pillarIcon(name) {
  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.setAttribute("class", "pillar__icon");
  for (const [key, value] of Object.entries(SVG_ATTRIBUTES)) {
    svg.setAttribute(key, value);
  }
  for (const d of PILLAR_PATHS[name]) {
    const path = document.createElementNS(SVG_NAMESPACE, "path");
    path.setAttribute("d", d);
    path.setAttribute("pathLength", "1");
    svg.append(path);
  }
  return svg;
}
