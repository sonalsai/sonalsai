import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import gsap from "gsap";
import { prefersReducedMotion } from "../../utils/mangaMotion";
import styles from "./LivingBlade.module.scss";

const IDLE_PARTICLES = [
  { id: "e1", left: "26%", top: "14%", kind: "ember", size: 4, dur: 5.8, delay: 0.2 },
  { id: "e2", left: "78%", top: "28%", kind: "shard", size: 5, dur: 6.6, delay: 1.4 },
  { id: "e3", left: "16%", top: "46%", kind: "ember", size: 3, dur: 5.2, delay: 2.1 },
  { id: "e4", left: "86%", top: "54%", kind: "ember", size: 4, dur: 6.1, delay: 0.7 },
  { id: "e5", left: "30%", top: "74%", kind: "shard", size: 5, dur: 7.0, delay: 1.9 },
  { id: "e6", left: "82%", top: "82%", kind: "ink", size: 4, dur: 5.6, delay: 2.8 },
  { id: "e7", left: "64%", top: "40%", kind: "ink", size: 4, dur: 6.4, delay: 0.9 },
];

const SURGE_BURST_VECTORS = [
  { id: "b1", tx: "-40px", ty: "-30px", rot: "-24deg" },
  { id: "b2", tx: "42px", ty: "-24px", rot: "32deg" },
  { id: "b3", tx: "-46px", ty: "14px", rot: "-40deg" },
  { id: "b4", tx: "46px", ty: "22px", rot: "20deg" },
  { id: "b5", tx: "-16px", ty: "48px", rot: "-15deg" },
  { id: "b6", tx: "24px", ty: "-48px", rot: "45deg" },
];

const SLASH_INTERVAL_MS = 11000;
const SLASH_INITIAL_DELAY_MS = 3800;
const SLASH_DURATION_MS = 820;
const SURGE_DURATION_MS = 1250;
const COMBO_RESET_MS = 1600;
const PROXIMITY_RADIUS_PX = 440;

const SLASH_CALLOUTS = [
  { kanji: "「斬」", sub: "SLASH" },
  { kanji: "「連撃」", sub: "COUNTER" },
  { kanji: "「一閃」", sub: "WHIRLWIND" },
];

const ABOUT_BORDER_PAD_X = 20;
const ABOUT_BORDER_PAD_TOP = 22;
const ABOUT_BORDER_PAD_BOTTOM = 28;
const SFX_FLIP_EDGE_PX = 96;

const clampAboutOffset = (tx, ty, layerEl, anchorEl, sectionEl) => {
  if (!layerEl || !anchorEl || !sectionEl) {
    return { x: tx, y: ty };
  }

  const baseLeft = anchorEl.offsetLeft;
  const baseTop = anchorEl.offsetTop;
  const secWidth = sectionEl.clientWidth;
  const secHeight = sectionEl.clientHeight;
  const width = layerEl.offsetWidth;
  const height = layerEl.offsetHeight;
  const padTop = Math.min(ABOUT_BORDER_PAD_TOP, baseTop);

  const minTx = ABOUT_BORDER_PAD_X - baseLeft;
  const maxTx = Math.max(minTx, secWidth - ABOUT_BORDER_PAD_X - width - baseLeft);
  const minTy = padTop - baseTop;
  const maxTy = Math.max(minTy, secHeight - ABOUT_BORDER_PAD_BOTTOM - height - baseTop);

  return {
    x: Math.max(minTx, Math.min(maxTx, tx)),
    y: Math.max(minTy, Math.min(maxTy, ty)),
  };
};

/**
 * Interactive playable "Living Blade" centerpiece inside Chapter 02:
 * supports cursor magnetism, free drag & fling inertia bounded within the About section,
 * rapid 3-stage click/keyboard slash combos anywhere in About,
 * smooth sheathe return, and off-viewport / reduced-motion throttling.
 */
const LivingBlade = ({ sectionRef }) => {
  const anchorRef = useRef(null);
  const layerRef = useRef(null);
  const proxWrapRef = useRef(null);
  const wieldWrapRef = useRef(null);
  const triggerRef = useRef(null);

  const slashEndTimerRef = useRef(null);
  const surgeEndTimerRef = useRef(null);
  const comboTimerRef = useRef(null);
  const isMovedRef = useRef(false);

  const dragStateRef = useRef({
    active: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    vx: 0,
    vy: 0,
    x: 0,
    y: 0,
  });

  const [reduceMotion, setReduceMotion] = useState(() => prefersReducedMotion());
  const [isVisible, setIsVisible] = useState(false);
  const [isMoved, setIsMoved] = useState(false);
  const [sfxRight, setSfxRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [surgeRunId, setSurgeRunId] = useState(0);
  const [isSurging, setIsSurging] = useState(false);
  const [slashRunId, setSlashRunId] = useState(0);
  const [isSlashing, setIsSlashing] = useState(false);
  const [comboCount, setComboCount] = useState(0);
  const comboCountRef = useRef(0);

  // Sync reduced-motion preference dynamically
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(Boolean(mq?.matches));
    syncMotion();
    mq?.addEventListener?.("change", syncMotion);
    return () => mq?.removeEventListener?.("change", syncMotion);
  }, []);

  // Pause idle CSS animations & ambient timer when #about exits viewport
  useEffect(() => {
    const target = sectionRef?.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.02 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [sectionRef]);

  const fireSlashFX = useCallback(
    ({ withSurge = true, advanceCombo = false } = {}) => {
      if (reduceMotion) return 1;

      const nextCombo = advanceCombo ? comboCountRef.current + 1 : 1;
      if (advanceCombo) {
        comboCountRef.current = nextCombo;
        setComboCount(nextCombo);
        clearTimeout(comboTimerRef.current);
        comboTimerRef.current = window.setTimeout(() => {
          comboCountRef.current = 0;
          setComboCount(0);
        }, COMBO_RESET_MS);
      }

      const anchorEl = anchorRef.current;
      if (anchorEl) {
        const leftOffset = anchorEl.offsetLeft + dragStateRef.current.x;
        setSfxRight(leftOffset < SFX_FLIP_EDGE_PX);
      }

      setIsSlashing(true);
      setSlashRunId((id) => id + 1);
      clearTimeout(slashEndTimerRef.current);
      slashEndTimerRef.current = window.setTimeout(() => {
        setIsSlashing(false);
      }, SLASH_DURATION_MS);

      if (withSurge) {
        setSurgeRunId((id) => id + 1);
        setIsSurging(true);
        clearTimeout(surgeEndTimerRef.current);
        surgeEndTimerRef.current = window.setTimeout(() => {
          setIsSurging(false);
        }, SURGE_DURATION_MS);
      }

      return nextCombo;
    },
    [reduceMotion]
  );

  // GSAP kinetic swing combos (alternating arc -> reverse cut -> 360 cleave every 3rd hit)
  const swingBladeStrike = useCallback(
    (comboIndex) => {
      const wieldEl = wieldWrapRef.current;
      if (!wieldEl || reduceMotion) return;

      gsap.killTweensOf(wieldEl, "x,y,rotation,scale");
      const beat = (comboIndex - 1) % 3;

      if (beat === 0) {
        gsap
          .timeline()
          .to(wieldEl, {
            x: -22,
            y: 12,
            rotation: -18,
            scale: 1.04,
            duration: 0.14,
            ease: "power2.out",
          })
          .to(wieldEl, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.56,
            ease: "elastic.out(1, 0.5)",
          });
      } else if (beat === 1) {
        gsap
          .timeline()
          .to(wieldEl, {
            x: 18,
            y: -16,
            rotation: 19,
            scale: 1.06,
            duration: 0.14,
            ease: "power2.out",
          })
          .to(wieldEl, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.56,
            ease: "elastic.out(1, 0.5)",
          });
      } else {
        gsap
          .timeline()
          .to(wieldEl, {
            rotation: "-=360",
            scale: 1.08,
            duration: 0.42,
            ease: "power3.out",
          })
          .to(wieldEl, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.55,
            ease: "elastic.out(1, 0.48)",
          });
      }
    },
    [reduceMotion]
  );

  // Ambient slash pulse while #about is in view and user isn't holding the sword
  useEffect(() => {
    if (!isVisible || reduceMotion) {
      setIsSurging(false);
      setIsSlashing(false);
      clearTimeout(slashEndTimerRef.current);
      clearTimeout(surgeEndTimerRef.current);
      clearTimeout(comboTimerRef.current);
      return undefined;
    }

    let intervalId = null;
    const initialTimer = window.setTimeout(() => {
      if (!dragStateRef.current.active) {
        fireSlashFX({ withSurge: true, advanceCombo: false });
      }
      intervalId = window.setInterval(() => {
        if (!dragStateRef.current.active && comboCountRef.current === 0) {
          fireSlashFX({ withSurge: true, advanceCombo: false });
        }
      }, SLASH_INTERVAL_MS);
    }, SLASH_INITIAL_DELAY_MS);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(slashEndTimerRef.current);
      clearTimeout(surgeEndTimerRef.current);
      clearTimeout(comboTimerRef.current);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isVisible, reduceMotion, fireSlashFX]);

  // Cursor magnetism inside #about via GSAP quickTo
  useEffect(() => {
    const host = sectionRef?.current;
    const proxEl = proxWrapRef.current;
    const finePointer = Boolean(
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
    );

    if (!host || !proxEl || !finePointer || reduceMotion || !isVisible) {
      if (layerRef.current) layerRef.current.style.setProperty("--prox", "0");
      if (proxEl) gsap.set(proxEl, { x: 0, y: 0, rotation: 0 });
      return undefined;
    }

    const xTo = gsap.quickTo(proxEl, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(proxEl, "y", { duration: 0.35, ease: "power3.out" });
    const rotTo = gsap.quickTo(proxEl, "rotation", { duration: 0.35, ease: "power3.out" });

    const onPointerMove = (e) => {
      if (dragStateRef.current.active) return;

      const rect = proxEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist >= PROXIMITY_RADIUS_PX) {
        layerRef.current?.style.setProperty("--prox", "0");
        xTo(0);
        yTo(0);
        rotTo(0);
        return;
      }

      const prox = 1 - dist / PROXIMITY_RADIUS_PX;
      const nx = Math.max(-1, Math.min(1, dx / (PROXIMITY_RADIUS_PX * 0.55)));
      const ny = Math.max(-1, Math.min(1, dy / (PROXIMITY_RADIUS_PX * 0.55)));

      layerRef.current?.style.setProperty("--prox", prox.toFixed(3));
      xTo(nx * prox * 15);
      yTo(ny * prox * 12);
      rotTo(nx * prox * 11);
    };

    const onPointerLeave = () => {
      if (dragStateRef.current.active) return;
      layerRef.current?.style.setProperty("--prox", "0");
      xTo(0);
      yTo(0);
      rotTo(0);
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [sectionRef, reduceMotion, isVisible]);

  const dockBlade = useCallback(() => {
    const layerEl = layerRef.current;
    const wieldEl = wieldWrapRef.current;
    if (!layerEl || !isMovedRef.current) return;

    gsap.killTweensOf(layerEl, "x,y");
    if (wieldEl) gsap.killTweensOf(wieldEl, "x,y,rotation,scale");

    clearTimeout(slashEndTimerRef.current);
    clearTimeout(surgeEndTimerRef.current);
    clearTimeout(comboTimerRef.current);
    comboCountRef.current = 0;
    setComboCount(0);
    setIsSlashing(false);
    setIsSurging(false);

    const finishDock = () => {
      gsap.set(layerEl, { clearProps: "x,y,transform" });
      if (wieldEl) {
        gsap.set(wieldEl, { x: 0, y: 0, rotation: 0, scale: 1 });
      }
      dragStateRef.current.active = false;
      dragStateRef.current.x = 0;
      dragStateRef.current.y = 0;
      isMovedRef.current = false;
      setIsMoved(false);
      setSfxRight(false);
    };

    if (reduceMotion) {
      finishDock();
      return;
    }

    if (wieldEl) {
      gsap.to(wieldEl, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.36,
        ease: "power2.out",
      });
    }

    gsap.to(layerEl, {
      x: 0,
      y: 0,
      duration: 0.48,
      ease: "power3.inOut",
      onComplete: finishDock,
    });
  }, [reduceMotion]);

  // Keep moved blade clamped within #about borders on resize & return on Escape
  useEffect(() => {
    if (!isMoved) return undefined;

    if (reduceMotion) {
      dockBlade();
      return undefined;
    }

    const handleKeyEscape = (e) => {
      if (e.key === "Escape") {
        dockBlade();
      }
    };

    const handleResize = () => {
      const layerEl = layerRef.current;
      const anchorEl = anchorRef.current;
      const sectionEl = sectionRef?.current;
      if (!layerEl || !anchorEl || !sectionEl || !isMovedRef.current) return;

      const curTx = layerEl.getBoundingClientRect().left - anchorEl.getBoundingClientRect().left;
      const curTy = layerEl.getBoundingClientRect().top - anchorEl.getBoundingClientRect().top;
      const clamped = clampAboutOffset(curTx, curTy, layerEl, anchorEl, sectionEl);
      dragStateRef.current.x = clamped.x;
      dragStateRef.current.y = clamped.y;
      gsap.set(layerEl, { x: clamped.x, y: clamped.y });
    };

    window.addEventListener("keydown", handleKeyEscape);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMoved, reduceMotion, sectionRef, dockBlade]);

  // Free grab, About-bounded drag follow, velocity banking, and bounded inertia release
  const handlePointerDown = (e) => {
    if (e.button !== 0 || reduceMotion) return;
    const layerEl = layerRef.current;
    const anchorEl = anchorRef.current;
    const wieldEl = wieldWrapRef.current;
    const proxEl = proxWrapRef.current;
    if (!layerEl || !anchorEl || !wieldEl) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    gsap.killTweensOf(layerEl, "x,y");
    gsap.killTweensOf(wieldEl, "x,y,rotation,scale");
    if (proxEl) {
      gsap.to(proxEl, { x: 0, y: 0, rotation: 0, duration: 0.14, ease: "power2.out" });
    }

    clearTimeout(slashEndTimerRef.current);
    clearTimeout(surgeEndTimerRef.current);
    clearTimeout(comboTimerRef.current);
    comboCountRef.current = 0;
    setComboCount(0);
    setIsSlashing(false);
    setIsSurging(false);

    const anchorRect = anchorEl.getBoundingClientRect();
    const layerRect = layerEl.getBoundingClientRect();
    const curTx = layerRect.left - anchorRect.left;
    const curTy = layerRect.top - anchorRect.top;
    gsap.set(layerEl, { x: curTx, y: curTy });

    dragStateRef.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: curTx,
      originY: curTy,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
      x: curTx,
      y: curTy,
    };

    setIsDragging(true);
    layerEl.style.setProperty("--prox", "1");
    gsap.to(wieldEl, { scale: 1.04, duration: 0.14, ease: "power2.out" });
  };

  const handlePointerMoveDrag = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;
    const layerEl = layerRef.current;
    const anchorEl = anchorRef.current;
    const wieldEl = wieldWrapRef.current;
    const sectionEl = sectionRef?.current;
    if (!layerEl || !anchorEl || !wieldEl || !sectionEl) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    const instVx = ((e.clientX - state.lastX) / dt) * 16;
    const instVy = ((e.clientY - state.lastY) / dt) * 16;
    state.vx = state.vx * 0.5 + instVx * 0.5;
    state.vy = state.vy * 0.5 + instVy * 0.5;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.lastTime = now;

    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
      if (!isMovedRef.current) {
        isMovedRef.current = true;
        setIsMoved(true);
      }
    }

    if (!state.moved) return;

    const clamped = clampAboutOffset(
      state.originX + dx,
      state.originY + dy,
      layerEl,
      anchorEl,
      sectionEl
    );
    state.x = clamped.x;
    state.y = clamped.y;

    const tilt = Math.max(-32, Math.min(32, state.vx * 1.15 - state.vy * 0.22));
    gsap.set(layerEl, { x: state.x, y: state.y });
    gsap.to(wieldEl, {
      rotation: tilt,
      scale: 1.04,
      duration: 0.1,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const endDrag = (e) => {
    const state = dragStateRef.current;
    if (!state.active || (e.pointerId !== undefined && state.pointerId !== e.pointerId)) {
      return;
    }

    if (e.currentTarget?.hasPointerCapture?.(state.pointerId)) {
      e.currentTarget.releasePointerCapture(state.pointerId);
    }

    const wasDragged = state.moved;
    state.active = false;
    state.pointerId = null;
    setIsDragging(false);

    const layerEl = layerRef.current;
    const anchorEl = anchorRef.current;
    const wieldEl = wieldWrapRef.current;
    const sectionEl = sectionRef?.current;
    if (!wasDragged) {
      const next = fireSlashFX({ withSurge: true, advanceCombo: true });
      swingBladeStrike(next);
      return;
    }

    if (layerEl && anchorEl && sectionEl && isMovedRef.current) {
      const stale = performance.now() - state.lastTime > 90;
      const vx = stale ? 0 : state.vx;
      const vy = stale ? 0 : state.vy;
      const coastX = Math.max(-220, Math.min(220, vx * 7.5));
      const coastY = Math.max(-220, Math.min(220, vy * 7.5));
      const target = clampAboutOffset(
        state.x + coastX,
        state.y + coastY,
        layerEl,
        anchorEl,
        sectionEl
      );
      state.x = target.x;
      state.y = target.y;
      setSfxRight(anchorEl.offsetLeft + target.x < SFX_FLIP_EDGE_PX);

      gsap.to(layerEl, {
        x: target.x,
        y: target.y,
        duration: 0.54,
        ease: "power3.out",
      });
    }

    if (wieldEl) {
      gsap.to(wieldEl, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.58,
        ease: "elastic.out(1, 0.48)",
      });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const next = fireSlashFX({ withSurge: true, advanceCombo: true });
      swingBladeStrike(next);
    } else if (e.key === "Escape" && isMovedRef.current) {
      e.preventDefault();
      dockBlade();
    }
  };

  const ambientActive = isVisible && !reduceMotion && !isDragging;
  const calloutIdx = Math.max(0, (comboCount - 1) % SLASH_CALLOUTS.length);
  const callout = SLASH_CALLOUTS[calloutIdx];

  return (
    <>
      <div
        ref={anchorRef}
        className={`${styles.livingBladeLayer} ${styles.anchorSlot}`}
        aria-hidden="true"
      />
      <div
        ref={layerRef}
        className={`${styles.livingBladeLayer} ${isMoved ? styles.isMoved : ""} ${
          ambientActive ? "" : styles.ambientPaused
        } ${isSurging ? styles.isSurging : ""} ${
          isDragging ? styles.isDragging : ""
        }`}
      >
      {/* Crimson aura behind blade */}
      <div className={styles.crimsonAura} aria-hidden="true" />

      {/* Circular shockwave ring on strike/surge */}
      {isSurging && !isDragging && (
        <span
          key={`wave-${surgeRunId}`}
          className={styles.surgeShockwave}
          aria-hidden="true"
        />
      )}

      {/* Drifting crimson embers & ink shards */}
      {!reduceMotion && !isDragging && (
        <div className={styles.ambientParticles} aria-hidden="true">
          {IDLE_PARTICLES.map((p) => (
            <span
              key={p.id}
              className={`${styles.floatBit} ${
                p.kind === "shard"
                  ? styles.inkShard
                  : p.kind === "ink"
                  ? styles.inkCream
                  : styles.emberDot
              }`}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Radial burst specks during surge */}
      {isSurging && !isDragging && (
        <div key={`burst-${surgeRunId}`} className={styles.surgeBurstField} aria-hidden="true">
          {SURGE_BURST_VECTORS.map((v) => (
            <span
              key={v.id}
              className={styles.burstParticle}
              style={{
                "--bx": v.tx,
                "--by": v.ty,
                "--brot": v.rot,
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive grab/drag/click sword button */}
      <button
        ref={triggerRef}
        type="button"
        className={styles.swordTrigger}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMoveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Drag, flick, or click the sword to swing and unleash slash combos"
      >
        <span ref={wieldWrapRef} className={styles.wieldWrap}>
          <span className={styles.swordIdleMotion}>
            <span ref={proxWrapRef} className={styles.swordProximityWrap}>
              <span className={styles.swordSlashMotion}>
                <img
                  src="/about-sword.png"
                  width="372"
                  height="1019"
                  decoding="async"
                  draggable={false}
                  alt=""
                  className={styles.swordArtwork}
                />

                {/* Crimson Brand seal glow */}
                <span className={styles.brandSymbolProx} aria-hidden="true">
                  <span className={styles.brandSymbolGlow} />
                </span>

                {/* Blade edge gleam during slash */}
                {isSlashing && (
                  <span key={`blade-${slashRunId}`} className={styles.bladeSurgeMask} aria-hidden="true">
                    <span className={styles.bladeSurgeStreak} />
                  </span>
                )}
              </span>
            </span>
          </span>
        </span>
      </button>

      {/* Subtle hover affordance hint while docked */}
      {!reduceMotion && !isMoved && (
        <span
          className={`${styles.playHint} ${
            isHovered && !isDragging ? styles.playHintVisible : ""
          }`}
          aria-hidden="true"
        >
          DRAG OR CLICK BLADE
        </span>
      )}

      {/* Return/sheathe control when moved inside #about */}
      {!reduceMotion && isMoved && !isDragging && (
        <button
          type="button"
          className={styles.dockBtn}
          onClick={dockBlade}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Return sword back to resting slot"
        >
          SHEATHE // 収める
        </button>
      )}

      {/* Crimson slash arc + splatter + live combo SFX badge */}
      {isSlashing && !isDragging && (
        <div key={`slash-${slashRunId}`} className={styles.slashFxLayer} aria-hidden="true">
          <span className={styles.slashArcTrail} />
          <svg
            className={styles.slashSplatter}
            viewBox="0 0 64 64"
            fill="none"
          >
            <path d="M12 24 L26 28 L18 36 Z" fill="#ED1C2E" />
            <circle cx="34" cy="22" r="2.6" fill="#ED1C2E" />
            <circle cx="44" cy="34" r="2" fill="#F5EBDD" />
            <path d="M28 40 L40 46 L31 50 Z" fill="#ED1C2E" />
            <circle cx="52" cy="48" r="1.6" fill="#ED1C2E" />
          </svg>
          <div
            className={`${styles.slashSfxPanel} ${sfxRight ? styles.sfxRight : ""}`}
            lang="ja"
          >
            <span className={styles.sfxKanji}>{callout.kanji}</span>
            <span className={styles.sfxSub}>
              {comboCount > 1
                ? `${callout.sub} x${comboCount}`
                : `${callout.sub} // 001`}
            </span>
          </div>
        </div>
      )}
      </div>
    </>
  );
};

LivingBlade.propTypes = {
  sectionRef: PropTypes.shape({
    current: PropTypes.any,
  }).isRequired,
};

export default LivingBlade;
