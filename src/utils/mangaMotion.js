import { animate, createScope, stagger, svg } from "animejs";

/** Shared Framer Motion spring tuned for snappy comic-panel settles. */
export const inkSpring = {
  type: "spring",
  stiffness: 340,
  damping: 26,
  mass: 0.75,
};

export const viewportOnce = {
  once: true,
  amount: 0.18,
};

export const panelSlamVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.97,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...inkSpring,
      delay,
    },
  }),
};

export const stampPopVariants = {
  hidden: {
    opacity: 0,
    scale: 1.45,
    rotate: -14,
  },
  visible: (delay = 0.15) => ({
    opacity: 1,
    scale: 1,
    rotate: -4,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 18,
      delay,
    },
  }),
};

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

/**
 * Animates SVG ink strokes inside a root container using Anime.js v4 createScope.
 * Returns a cleanup function that reverts the scope safely on React unmount.
 */
export const createInkDrawScope = (rootRef, selector = ".manga-ink-stroke") => {
  if (!rootRef?.current || prefersReducedMotion()) {
    return () => {};
  }

  const scope = createScope({ root: rootRef }).add(() => {
    const targets = rootRef.current?.querySelectorAll(selector);
    if (!targets?.length) return;

    animate(svg.createDrawable(targets), {
      draw: ["0 0", "0 1"],
      ease: "outQuart",
      duration: 900,
      delay: stagger(90),
    });
  });

  return () => scope.revert();
};
