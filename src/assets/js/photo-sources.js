const SIZES = {
  lead: "(min-width: 64rem) 724px, 100vw",
  tile: "(min-width: 64rem) 356px, 50vw",
};

function stemOf(src) {
  return src.replace(/\.[^.]+$/, "");
}

function variant(photo, width, ext) {
  const stem = stemOf(photo.src);
  return width === photo.width ? `${stem}.${ext}` : `${stem}-${width}.${ext}`;
}

export function srcsetFor(photo, ext) {
  return photo.widths.map((width) => `${variant(photo, width, ext)} ${width}w`).join(", ");
}

export function sizesFor(isLead) {
  return isLead ? SIZES.lead : SIZES.tile;
}

export function largeSrc(photo) {
  return `${stemOf(photo.src)}.webp`;
}
