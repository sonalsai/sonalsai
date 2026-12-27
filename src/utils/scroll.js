/** People who ask their computer for less motion get still pictures. Read once: a change needs a reload. */
export const prefersStill =
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The 3D section is one tall block. Scrolling through it passes `count` equal
 * stations: 0 shows all the models, 1 to count - 1 show one app each.
 */
export const stationAt = (scrollY, { top, height, view }, count) => {
  const span = height - view;
  if (span <= 0) return 0;
  return Math.min(count - 1, Math.max(0, Math.floor(((scrollY - top) / span) * count)));
};

export const scrollTopFor = (station, { top, height, view }, count) =>
  station === 0 ? top : top + ((station + 0.5) / count) * (height - view);

/** onFocus for a row that scrolls sideways: bring the whole button into view. */
export const showWhole = (event) =>
  event.target.scrollIntoView({ block: "nearest", inline: "center" });
