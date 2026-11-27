import { useEffect } from "react";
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
  amount: 0.16,
};

export const panelSlamVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.98,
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

/** Irregular ink-mask polygon reveal tailored for portraits and focal manga panels. */
export const inkMaskVariants = {
  hidden: {
    opacity: 0,
    clipPath: "polygon(12% 0%, 100% 0%, 88% 100%, 12% 100%)",
    scale: 1.04,
  },
  visible: (delay = 0.08) => ({
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
};

/** Directional comic-panel clip wipe. */
const WIPE_POLYGONS = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  top: "inset(0 0 100% 0)",
  bottom: "inset(100% 0 0 0)",
};

export const wipeClipVariants = (direction = "left") => ({
  hidden: {
    opacity: 0,
    clipPath: WIPE_POLYGONS[direction] || WIPE_POLYGONS.bottom,
    y: direction === "bottom" ? 16 : 0,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    clipPath: "inset(0 0% 0 0%)",
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
});

/** Controlled editorial heading impact entrance without continuous shaking. */
export const headingImpactVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 1.05,
  },
  visible: (delay = 0.06) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 360,
      damping: 26,
      delay,
    },
  }),
};

/** Subtle halftone background fade-in. */
export const halftoneRevealVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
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
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const staggerLineVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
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

/**
 * Animates a DOM text element's numeric value cleanly on viewport entry without React re-renders.
 * Respects prefers-reduced-motion and cleans up IntersectionObserver and active frames on unmount.
 */
export const useCountUpOnView = (
  ref,
  target,
  { duration = 1100, decimals = 0, suffix = "" } = {}
) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const format = (val) =>
      `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;

    if (prefersReducedMotion()) {
      el.textContent = format(target);
      return undefined;
    }

    el.textContent = format(0);
    let rafId = 0;
    let triggered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || triggered) return;
        triggered = true;
        observer.disconnect();

        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          // OutQuart ease
          const eased = 1 - (1 - progress) ** 4;
          el.textContent = format(target * eased);
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            el.textContent = format(target);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [ref, target, duration, decimals, suffix]);
};
