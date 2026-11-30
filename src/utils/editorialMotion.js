import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isPluginRegistered = false;

export const ensureGsapPlugins = () => {
  if (typeof window === "undefined") return;
  if (!isPluginRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    isPluginRegistered = true;
  }
};

export const EDITORIAL_QUERIES = {
  desktop: "(min-width: 1025px) and (prefers-reduced-motion: no-preference)",
  tablet:
    "(min-width: 769px) and (max-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 768px) and (prefers-reduced-motion: no-preference)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
};

const WIPE_CLIP_FROM = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
  diagonal: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
};

const WIPE_CLIP_TO = {
  bottom: "inset(0% 0% 0% 0%)",
  top: "inset(0% 0% 0% 0%)",
  left: "inset(0% 0% 0% 0%)",
  right: "inset(0% 0% 0% 0%)",
  diagonal: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
};

/**
 * React hook binding GSAP context + responsive matchMedia inside a container ref
 * with guaranteed ScrollTrigger cleanup on unmount or route changes.
 */
export const useEditorialScope = (scopeRef, setupFn, deps = []) => {
  useLayoutEffect(() => {
    const scopeEl = scopeRef?.current;
    if (!scopeEl || typeof window === "undefined") return undefined;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(EDITORIAL_QUERIES, (context) => {
        return setupFn({
          gsap,
          ScrollTrigger,
          conditions: context.conditions,
          scope: scopeEl,
        });
      });
    }, scopeEl);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

/**
 * Upward split/mask text entrance inside overflow-hidden line or word wrappers.
 */
export const revealMaskedText = (
  targets,
  {
    trigger,
    start = "top 86%",
    yPercent = 108,
    stagger = 0.08,
    duration = 0.72,
    delay = 0,
  } = {}
) => {
  return gsap.fromTo(
    targets,
    { yPercent, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: "power4.out",
      force3D: true,
      clearProps: trigger ? "transform" : undefined,
      scrollTrigger: trigger
        ? {
            trigger,
            start,
            once: true,
          }
        : undefined,
    }
  );
};

/**
 * Editorial clip-path image/panel mask reveal.
 */
export const clipMaskWipe = (
  target,
  {
    direction = "bottom",
    trigger,
    start = "top 85%",
    duration = 0.85,
    delay = 0,
    scaleFrom = 1.04,
  } = {}
) => {
  const fromClip = WIPE_CLIP_FROM[direction] || WIPE_CLIP_FROM.bottom;
  const toClip = WIPE_CLIP_TO[direction] || WIPE_CLIP_TO.bottom;

  return gsap.fromTo(
    target,
    { clipPath: fromClip, opacity: 0.2, scale: scaleFrom },
    {
      clipPath: toClip,
      opacity: 1,
      scale: 1,
      duration,
      delay,
      ease: "power3.out",
      force3D: true,
      clearProps: "clipPath,transform",
      scrollTrigger: trigger
        ? {
            trigger,
            start,
            once: true,
          }
        : undefined,
    }
  );
};

/**
 * Prepares SVG geometry elements for GSAP stroke drawing and returns a tween.
 */
export const animateSvgStrokes = (
  elements,
  {
    trigger,
    start = "top 82%",
    end = "top 35%",
    scrub = false,
    stagger = 0.045,
    duration = 0.7,
  } = {}
) => {
  const nodes = gsap.utils.toArray(elements);
  if (!nodes.length) return null;

  nodes.forEach((node) => {
    let length = 120;
    try {
      if (typeof node.getTotalLength === "function") {
        length = Math.max(1, Math.ceil(node.getTotalLength()));
      }
    } catch {
      length = 120;
    }
    gsap.set(node, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });

  return gsap.to(nodes, {
    strokeDashoffset: 0,
    duration,
    stagger,
    ease: scrub ? "none" : "power2.out",
    scrollTrigger: trigger
      ? {
          trigger,
          start,
          end: scrub ? end : undefined,
          scrub: scrub === true ? 0.65 : scrub,
          once: !scrub,
        }
      : undefined,
  });
};

/**
 * Scroll-scrubbed GPU vertical parallax helper.
 */
export const depthParallax = (
  target,
  {
    trigger,
    start = "top bottom",
    end = "bottom top",
    fromY = 24,
    toY = -24,
    scrub = 0.6,
  } = {}
) => {
  return gsap.fromTo(
    target,
    { y: fromY },
    {
      y: toY,
      ease: "none",
      force3D: true,
      scrollTrigger: {
        trigger: trigger || target,
        start,
        end,
        scrub,
      },
    }
  );
};

/**
 * Scrolls smoothly using native/computed target with zero fixed-bar jitter.
 */
export { gsap, ScrollTrigger };
