import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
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

const SLASH_INTERVAL_MS = 10000;
const SLASH_INITIAL_DELAY_MS = 3200;
const SLASH_DURATION_MS = 780;
const SURGE_DURATION_MS = 1400;
const PROXIMITY_RADIUS_PX = 400;

/**
 * Continuous ambient "Living Blade" centerpiece for Chapter 02:
 * calm idle float + symbol glow, pointer proximity tilt, occasional crimson
 * slash + splatter + compact SFX panel fading over 780ms, and viewport lifecycle pause.
 */
const LivingBlade = ({ sectionRef }) => {
  const layerRef = useRef(null);
  const proxWrapRef = useRef(null);
  const rafRef = useRef(null);
  const targetProxRef = useRef({ prox: 0, tilt: 0, tx: 0, ty: 0 });
  const currentProxRef = useRef({ prox: 0, tilt: 0, tx: 0, ty: 0 });
  const slashLockRef = useRef(false);
  const slashEndTimerRef = useRef(null);
  const surgeEndTimerRef = useRef(null);

  const [reduceMotion, setReduceMotion] = useState(() => prefersReducedMotion());
  const [isCompact, setIsCompact] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [surgeRunId, setSurgeRunId] = useState(0);
  const [isSurging, setIsSurging] = useState(false);
  const [slashRunId, setSlashRunId] = useState(0);
  const [isSlashing, setIsSlashing] = useState(false);

  // Sync reduced-motion and compact viewport breakpoints safely
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncViewport = () => {
      setIsCompact(window.innerWidth <= 1023);
      setReduceMotion(Boolean(mq?.matches));
    };

    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    mq?.addEventListener?.("change", syncViewport);
    return () => {
      window.removeEventListener("resize", syncViewport);
      mq?.removeEventListener?.("change", syncViewport);
    };
  }, []);

  // Pause idle CSS animations & occasional slash timer when #about exits viewport
  useEffect(() => {
    const target = sectionRef?.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.02 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [sectionRef]);

  const fireSlashSequence = useCallback(
    ({ withSurge = false } = {}) => {
      if (reduceMotion || slashLockRef.current) return;
      slashLockRef.current = true;
      setIsSlashing(true);
      setSlashRunId((id) => id + 1);

      clearTimeout(slashEndTimerRef.current);
      slashEndTimerRef.current = window.setTimeout(() => {
        setIsSlashing(false);
        slashLockRef.current = false;
      }, SLASH_DURATION_MS);

      if (withSurge) {
        setSurgeRunId((id) => id + 1);
        setIsSurging(true);
        clearTimeout(surgeEndTimerRef.current);
        surgeEndTimerRef.current = window.setTimeout(() => {
          setIsSurging(false);
        }, SURGE_DURATION_MS);
      }
    },
    [reduceMotion]
  );

  // Occasional animated slash + blade energy pulse every 10s while visible
  useEffect(() => {
    if (!isVisible || reduceMotion) {
      setIsSurging(false);
      setIsSlashing(false);
      slashLockRef.current = false;
      clearTimeout(slashEndTimerRef.current);
      clearTimeout(surgeEndTimerRef.current);
      return undefined;
    }

    let intervalId = null;
    const initialTimer = window.setTimeout(() => {
      fireSlashSequence({ withSurge: true });
      intervalId = window.setInterval(() => {
        fireSlashSequence({ withSurge: true });
      }, SLASH_INTERVAL_MS);
    }, SLASH_INITIAL_DELAY_MS);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(slashEndTimerRef.current);
      clearTimeout(surgeEndTimerRef.current);
      slashLockRef.current = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [isVisible, reduceMotion, fireSlashSequence]);

  // Pointer proximity tracking mapped via rAF to CSS custom properties
  useEffect(() => {
    const host = sectionRef?.current;
    const finePointer = Boolean(
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
    );

    const resetCssVars = () => {
      targetProxRef.current = { prox: 0, tilt: 0, tx: 0, ty: 0 };
      currentProxRef.current = { prox: 0, tilt: 0, tx: 0, ty: 0 };
      if (layerRef.current) layerRef.current.style.setProperty("--prox", "0");
      if (proxWrapRef.current) {
        proxWrapRef.current.style.setProperty("--tilt", "0deg");
        proxWrapRef.current.style.setProperty("--tx", "0px");
        proxWrapRef.current.style.setProperty("--ty", "0px");
      }
    };

    if (!host || !finePointer || reduceMotion || isCompact || !isVisible) {
      resetCssVars();
      return undefined;
    }

    const stepLerp = () => {
      const t = targetProxRef.current;
      const c = currentProxRef.current;
      const ease = 0.14;

      c.prox += (t.prox - c.prox) * ease;
      c.tilt += (t.tilt - c.tilt) * ease;
      c.tx += (t.tx - c.tx) * ease;
      c.ty += (t.ty - c.ty) * ease;

      if (layerRef.current) {
        layerRef.current.style.setProperty("--prox", c.prox.toFixed(3));
      }
      if (proxWrapRef.current) {
        proxWrapRef.current.style.setProperty("--tilt", `${c.tilt.toFixed(3)}deg`);
        proxWrapRef.current.style.setProperty("--tx", `${c.tx.toFixed(2)}px`);
        proxWrapRef.current.style.setProperty("--ty", `${c.ty.toFixed(2)}px`);
      }

      const settled =
        Math.abs(t.prox - c.prox) < 0.004 &&
        Math.abs(t.tilt - c.tilt) < 0.01 &&
        Math.abs(t.tx - c.tx) < 0.02 &&
        Math.abs(t.ty - c.ty) < 0.02;

      if (settled && t.prox === 0) {
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(stepLerp);
    };

    const ensureLoop = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(stepLerp);
      }
    };

    const onPointerMove = (e) => {
      const targetEl = proxWrapRef.current || layerRef.current;
      if (!targetEl) return;
      const rect = targetEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.52;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist >= PROXIMITY_RADIUS_PX) {
        targetProxRef.current = { prox: 0, tilt: 0, tx: 0, ty: 0 };
        ensureLoop();
        return;
      }

      const prox = 1 - dist / PROXIMITY_RADIUS_PX;
      const nx = Math.max(-1, Math.min(1, dx / (PROXIMITY_RADIUS_PX * 0.6)));
      const ny = Math.max(-1, Math.min(1, dy / (PROXIMITY_RADIUS_PX * 0.6)));

      targetProxRef.current = {
        prox,
        tilt: nx * prox * 2.4,
        tx: nx * prox * 4.0,
        ty: ny * prox * 3.0,
      };
      ensureLoop();
    };

    const onPointerLeave = () => {
      targetProxRef.current = { prox: 0, tilt: 0, tx: 0, ty: 0 };
      ensureLoop();
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [sectionRef, reduceMotion, isCompact, isVisible]);

  const handleClick = useCallback(() => {
    fireSlashSequence({ withSurge: true });
  }, [fireSlashSequence]);

  const ambientActive = isVisible && !reduceMotion;

  return (
    <div
      ref={layerRef}
      className={`${styles.livingBladeLayer} ${
        ambientActive ? "" : styles.ambientPaused
      } ${isSurging ? styles.isSurging : ""}`}
    >
      {/* Restrained crimson outer aura behind sword, boosted gently by cursor proximity */}
      <div className={styles.crimsonAura} aria-hidden="true" />

      {/* Circular shockwave ring behind blade on occasional surge */}
      {isSurging && (
        <span
          key={`wave-${surgeRunId}`}
          className={styles.surgeShockwave}
          aria-hidden="true"
        />
      )}

      {/* Drifting crimson particles & ink fragments */}
      {!reduceMotion && (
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

      {/* Radial burst specks during occasional energy surge */}
      {isSurging && (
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

      {/* Keyboard- & click-accessible sword trigger */}
      <button
        type="button"
        className={styles.swordTrigger}
        onClick={handleClick}
        aria-label="Trigger Living Blade slash effect"
        tabIndex={isCompact ? -1 : 0}
        aria-hidden={isCompact || undefined}
      >
        <span className={styles.swordIdleMotion}>
          <span ref={proxWrapRef} className={styles.swordProximityWrap}>
            <span
              className={`${styles.swordSlashMotion} ${
                isSlashing ? styles.slashing : ""
              }`}
            >
              <img
                src="/about-sword.png"
                width="372"
                height="1019"
                decoding="async"
                alt=""
                className={styles.swordArtwork}
              />

              {/* Periodic crimson glow strictly anchored over the Brand symbol */}
              <span className={styles.brandSymbolProx} aria-hidden="true">
                <span className={styles.brandSymbolGlow} />
              </span>

              {/* Narrow crimson streak swept along blade only during occasional slash/surge */}
              {isSlashing && (
                <span key={`blade-${slashRunId}`} className={styles.bladeSurgeMask} aria-hidden="true">
                  <span className={styles.bladeSurgeStreak} />
                </span>
              )}
            </span>
          </span>
        </span>
      </button>

      {/* Occasional 780ms narrow crimson slash + ink splatter + 「斬」 SLASH // 001 manga panel */}
      {isSlashing && (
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
          <div className={styles.slashSfxPanel} lang="ja">
            <span className={styles.sfxKanji}>「斬」</span>
            <span className={styles.sfxSub}>{"SLASH // 001"}</span>
          </div>
        </div>
      )}
    </div>
  );
};

LivingBlade.propTypes = {
  sectionRef: PropTypes.shape({
    current: PropTypes.any,
  }).isRequired,
};

export default LivingBlade;
