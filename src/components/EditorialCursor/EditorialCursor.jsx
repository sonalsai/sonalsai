import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./EditorialCursor.module.scss";

/**
 * Global desktop context-aware editorial cursor powered by GSAP quickTo.
 * Automatically disabled on touch/coarse pointers and under prefers-reduced-motion.
 */
const EditorialCursor = () => {
  const cursorRef = useRef(null);
  const location = useLocation();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default");
  const modeRef = useRef("default");

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const finePointer = window.matchMedia("(pointer: fine)");
    const desktopMedia = window.matchMedia("(min-width: 1025px)");
    const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(
        finePointer.matches && desktopMedia.matches && !reducedMedia.matches
      );
    };

    update();
    finePointer.addEventListener("change", update);
    desktopMedia.addEventListener("change", update);
    reducedMedia.addEventListener("change", update);

    return () => {
      finePointer.removeEventListener("change", update);
      desktopMedia.removeEventListener("change", update);
      reducedMedia.removeEventListener("change", update);
    };
  }, []);

  // Reset hover state cleanly across route changes
  useEffect(() => {
    modeRef.current = "default";
    setMode("default");
  }, [location.pathname]);

  useEffect(() => {
    if (!enabled) return undefined;
    const node = cursorRef.current;
    if (!node) return undefined;

    const xTo = gsap.quickTo(node, "x", { duration: 0.16, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.16, ease: "power3.out" });

    const detectMode = (target) => {
      if (!(target instanceof Element)) return "default";
      const customTarget = target.closest("[data-cursor]");
      if (customTarget) {
        return customTarget.getAttribute("data-cursor") || "interactive";
      }
      if (target.closest("a, button, [role='button'], [role='tab']")) {
        return "interactive";
      }
      return "default";
    };

    const handleMove = (event) => {
      xTo(event.clientX);
      yTo(event.clientY);
      setVisible((prev) => (prev ? prev : true));

      const nextMode = detectMode(event.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const modeClass =
    mode === "project"
      ? styles.modeProject
      : mode === "blade"
      ? styles.modeBlade
      : mode === "interactive"
      ? styles.modeInteractive
      : "";

  return (
    <div
      ref={cursorRef}
      className={`${styles.cursorRoot} ${
        visible ? styles.cursorVisible : ""
      } ${modeClass}`}
      aria-hidden="true"
    >
      <div className={styles.reticle}>
        <span className={styles.halo} />
        <span className={styles.dot} />
        <span className={styles.projectPill}>
          <span className={styles.pillJp} lang="ja">
            閲覧
          </span>
          <span>VIEW PROJECT</span>
          <FiArrowUpRight />
        </span>
      </div>
    </div>
  );
};

export default EditorialCursor;
