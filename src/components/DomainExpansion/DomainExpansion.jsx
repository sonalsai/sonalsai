import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { createTimeline, stagger } from "animejs";
import styles from "./DomainExpansion.module.scss";
import { prefersReducedMotion } from "../../utils/mangaMotion";

const EXIT_MS = 700;
const TITLE_SPRING = { type: "spring", stiffness: 210, damping: 20, mass: 0.9 };

const CURSED_EMBERS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 73) % 76)}%`,
  delay: `${(i * 0.14) % 1.4}s`,
  duration: `${1.4 + (i % 4) * 0.35}s`,
  size: i % 3 === 0 ? 7 : 4,
  crimson: i % 2 === 0,
}));

// Artwork by @_phantom_artx_ (used as-is). Coordinates below are in the image's own
// 1206x992 pixel space so the SVG overlays it exactly.
const ART_SRC = "/domain-expansion-art.jpg";
const ART_CREDIT = "@_phantom_artx_";
// Hands + triangle + forearms, traced from the artwork; drawn above the rotating wheel.
const ART_CUTOUT =
  "633,194 708,297 924,597 964,651 1004,697 1038,749 1044,790 1034,836 1012,867 985,875 950,859 900,841 861,817 837,793 826,761 672,761 662,771 636,811 610,771 600,761 442,761 401,805 345,852 290,872 262,876 246,862 230,820 226,792 220,776 247,725 297,660 347,610 557,297";
// Smoke wisp above the apex sits on the top spoke; multiply-blended so the spoke shows through.
const ART_FLAME = "627,108 646,108 647,201 625,201";

// Wheel rebuilt to match the artwork's wheel (it is partly hidden in the image, so it
// can't be rotated as pixels). 8 spokes => a 45deg "click" loops seamlessly.
const WHEEL = { cx: 636, cy: 452, ringOuter: 276, ringInner: 250, knobDist: 360, knobR: 66, spokeW: 24 };
const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const rotateAt = (a) => `rotate(${a} ${WHEEL.cx} ${WHEEL.cy})`;

const WheelSilhouette = () => (
  <>
    {SPOKE_ANGLES.map((a) => (
      <rect
        key={`s${a}`}
        x={WHEEL.cx - WHEEL.spokeW / 2}
        y={WHEEL.cy - WHEEL.knobDist}
        width={WHEEL.spokeW}
        height={WHEEL.knobDist}
        transform={rotateAt(a)}
      />
    ))}
    {SPOKE_ANGLES.map((a) => (
      <circle
        key={`k${a}`}
        cx={WHEEL.cx}
        cy={WHEEL.cy - WHEEL.knobDist}
        r={WHEEL.knobR}
        transform={rotateAt(a)}
      />
    ))}
    <circle cx={WHEEL.cx} cy={WHEEL.cy} r={WHEEL.ringOuter} />
  </>
);

const MahoragaWheel = () => {
  const { cx, cy, ringInner, knobDist, knobR, spokeW } = WHEEL;
  return (
    <g className={styles.wheelSpin}>
      {/* Union outline: thick ink stroke layer, then white fill layer on top */}
      <g fill="#222" stroke="#222" strokeWidth="16">
        <WheelSilhouette />
      </g>
      <g fill="#fff">
        <WheelSilhouette />
      </g>
      <circle cx={cx} cy={cy} r={ringInner} stroke="#222" strokeWidth="8" />
      <g stroke="#222" strokeWidth="6">
        {SPOKE_ANGLES.map((a) => (
          <path
            key={a}
            d={`M${cx - spokeW / 2} ${cy - ringInner} V${cy - 40} M${cx + spokeW / 2} ${cy - ringInner} V${cy - 40}`}
            transform={rotateAt(a)}
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="40" fill="#fff" stroke="#222" strokeWidth="7" />
      <g stroke="#9a9a9a" strokeWidth="3" strokeLinecap="round">
        {SPOKE_ANGLES.map((a) => (
          <path
            key={a}
            d={`M${cx - knobR + 18} ${cy - knobDist + 22} A${knobR - 16} ${knobR - 16} 0 0 0 ${cx + knobR - 22} ${cy - knobDist + 18}`}
            transform={rotateAt(a)}
          />
        ))}
      </g>
    </g>
  );
};

/**
 * Full-screen Jujutsu Kaisen-inspired "Domain Expansion" (領域展開) opening sequence
 * featuring Sukuna's Enmaten hand mudra, cursed energy aura, anime impact flash,
 * and a night curtain that lifts to reveal the Hero spread.
 */
const DomainExpansion = ({ onComplete }) => {
  const rootRef = useRef(null);
  const [exiting, setExiting] = useState(false);
  const [impactFlash, setImpactFlash] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const root = rootRef.current;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = prevOverflow;
      onComplete();
    };

    const tl = createTimeline({
      defaults: { ease: "outExpo" },
    });

    tl.add(root?.querySelector(".domain-panel"), {
      opacity: [0, 1],
      scale: [1.18, 1],
      duration: 420,
    })
      .add(root?.querySelector(".domain-wheel"), { opacity: [0, 1], duration: 360 }, 120)
      .add(
        root?.querySelector(".domain-art"),
        { opacity: [0, 1], y: [-40, 0], duration: 520 },
        300
      );

    tl.add(
      root?.querySelectorAll(".domain-title-part"),
      {
        opacity: [0, 1],
        y: [26, 0],
        scale: [1.14, 1],
        duration: 480,
        delay: stagger(95),
      },
      680
    );

    // Long enough for the wheel to "click" a few times before the impact.
    const flashTimer = setTimeout(() => setImpactFlash(true), 2700);
    const flashOffTimer = setTimeout(() => setImpactFlash(false), 2830);
    const exitTimer = setTimeout(() => setExiting(true), 2860);
    const doneTimer = setTimeout(finish, 2860 + EXIT_MS);

    return () => {
      clearTimeout(flashTimer);
      clearTimeout(flashOffTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      tl.pause();
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => {
      document.body.style.overflow = "";
      onComplete();
    }, EXIT_MS);
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.overlay} ${exiting ? styles.exiting : ""}`}
      role="dialog"
      aria-label="Domain Expansion Intro"
    >
      {/* Night curtain: lifts straight up off the screen to reveal the Hero */}
      <motion.div
        className={styles.curtain}
        animate={exiting ? { y: "-101%" } : { y: 0 }}
        transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Cursed Speed-Lines & Crimson Aura */}
      <motion.div
        className={styles.speedField}
        animate={exiting ? { opacity: 0, scale: 1.25 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      />
      <div className={styles.cursedAura} aria-hidden="true" />

      {/* Rising Cursed Energy Embers */}
      <div className={styles.emberField} aria-hidden="true">
        {CURSED_EMBERS.map((ember) => (
          <span
            key={ember.id}
            className={`${styles.ember} ${ember.crimson ? styles.emberCrimson : styles.emberWhite}`}
            style={{
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
          />
        ))}
      </div>

      {/* Anime Impact Frame & Dismantle Slash */}
      {impactFlash && (
        <div className={styles.impactFlash} aria-hidden="true">
          <div className={styles.dismantleSlash} />
        </div>
      )}

      {/* Center Stage: Sukuna Enmaten Mudra + Domain Typography */}
      <motion.div
        className={styles.centerStage}
        animate={exiting ? { opacity: 0, y: "-30vh" } : { opacity: 1, y: 0 }}
        transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className={styles.kanjiBadge + " domain-title-part"}>
          領域展開 • RYŌIKI TENKAI
        </div>

        {/* Enmaten mudra artwork over a rotating Mahoraga wheel, on a manga panel */}
        <figure className={`${styles.mudraStage} domain-panel`}>
          <svg
            className={styles.artSvg}
            viewBox="186 -4 898 908"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="enmatenCutout">
                <polygon points={ART_CUTOUT} />
              </clipPath>
              <clipPath id="enmatenFlame">
                <polygon points={ART_FLAME} />
              </clipPath>
            </defs>
            <rect x="186" y="-4" width="898" height="908" fill="#fff" />
            <g className="domain-wheel">
              <MahoragaWheel />
            </g>
            <g className="domain-art">
              <image href={ART_SRC} width="1206" height="992" clipPath="url(#enmatenCutout)" />
              <image
                href={ART_SRC}
                width="1206"
                height="992"
                clipPath="url(#enmatenFlame)"
                style={{ mixBlendMode: "multiply" }}
              />
            </g>
          </svg>
          <figcaption className={styles.artCredit}>ART: {ART_CREDIT}</figcaption>
        </figure>

        {/* Words clash in from opposite edges */}
        <h2 className={styles.domainTitle} aria-label="Domain Expansion">
          <motion.span
            className={styles.titleWord}
            initial={{ x: "-70vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ...TITLE_SPRING, delay: 0.55 }}
          >
            DOMAIN
          </motion.span>{" "}
          <motion.span
            className={styles.titleWord}
            initial={{ x: "70vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ...TITLE_SPRING, delay: 0.55 }}
          >
            EXPANSION
          </motion.span>
        </h2>

        <p className={`${styles.domainSub} domain-title-part`}>
          FULL STACK ARCHITECTURE // SONAL SAI
        </p>

        <div className={`${styles.slashBar} domain-title-part`} />
      </motion.div>

      <button
        type="button"
        className={styles.skipBtn}
        onClick={handleSkip}
        aria-label="Skip Domain Expansion Intro"
      >
        SKIP &gt;&gt;
      </button>
    </div>
  );
};

DomainExpansion.propTypes = {
  onComplete: PropTypes.func.isRequired,
};

export default DomainExpansion;
