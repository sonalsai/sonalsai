import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HiDownload } from "react-icons/hi";
import { BsArrowRight } from "react-icons/bs";
import styles from "./HeroSection.module.scss";
import ScrambleText from "../../components/ScrambleText/ScrambleText";
import { scrollToSection } from "../../utils/scrollToSection";
import { profileSummary } from "../../constants/data";
import { prefersReducedMotion } from "../../utils/mangaMotion";

// Cinematic entrance (~1.7s): moon -> portrait wipe -> giant name -> shadow -> annotations -> info.
const EASE_OUT = [0.22, 1, 0.36, 1];
const at = (delay, duration = 0.55, ease = EASE_OUT) => ({ delay, duration, ease });

const T = {
  moon: at(0, 0.8),
  portrait: at(0.2, 1.0, [0.65, 0, 0.35, 1]),
  word: (i) => at(0.55 + i * 0.12, 0.7),
  shadow: at(1.05, 0.35),
  notes: (i) => at(0.9 + i * 0.08, 0.5),
  info: (i) => at(1.2 + i * 0.07, 0.45),
  ticker: at(1.1, 0.5),
  katana: at(0.35, 0.85),
};

const SHADOW_OFF = "0px 0px 0px #E51E2A";
const SHADOW_ON = "6px 6px 0px #E51E2A";

const useDepth = (mx, my, factor) => ({
  x: useTransform(mx, (v) => v * factor),
  y: useTransform(my, (v) => v * factor),
});

// Desktop-mouse parallax: one pointer signal, different depth per layer.
const useParallax = () => {
  const [enabled, setEnabled] = useState(false);
  const mx = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });

  useEffect(() => {
    setEnabled(
      Boolean(window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) &&
        !prefersReducedMotion()
    );
  }, []);

  return {
    moon: useDepth(mx, my, 6),
    portrait: useDepth(mx, my, 14),
    title: useDepth(mx, my, -8),
    katana: useDepth(mx, my, 3),
    onPointerMove: (e) => {
      if (!enabled) return;
      const r = e.currentTarget.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    },
    onPointerLeave: () => {
      mx.set(0);
      my.set(0);
    },
  };
};

const PORTRAIT_REVEAL = {
  hidden: { clipPath: "polygon(140% 0%, 170% 0%, 170% 100%, 110% 100%)" },
  shown: { clipPath: "polygon(-40% 0%, 170% 0%, 170% 100%, -80% 100%)" },
};

const fadeSlide = (x) => ({ hidden: { opacity: 0, x }, shown: { opacity: 1, x: 0 } });
const rise = { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } };

const HeroSection = ({ heroReady = true, onReplayDomain }) => {
  const parallax = useParallax();
  const reduceMotion = prefersReducedMotion();

  return (
    <motion.section
      className={styles.hero}
      id="hero"
      initial="hidden"
      animate={heroReady ? "shown" : "hidden"}
      onPointerMove={parallax.onPointerMove}
      onPointerLeave={parallax.onPointerLeave}
    >
      {/* Layer 1: paper, rays, halftone, ink scratches */}
      <div className={styles.halftoneTopLeft} aria-hidden="true" />
      <div className={styles.halftoneBottomRight} aria-hidden="true" />
      <div className={styles.speedLines} aria-hidden="true" />
      <svg className={styles.scratches} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 5 L42 21 M28 2 L54 15 M33 9 L47 13" />
      </svg>
      <svg className={styles.filters} aria-hidden="true">
        <defs>
          <filter id="katana-alpha" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1 0 0 0 1"
              result="whiteKeyed"
            />
            <feComposite in="whiteKeyed" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* Layers 2-3: blood moon + portrait, aligned to the photo's face centre. */}
      <div className={styles.visual} aria-hidden="true">
        <motion.div
          className={styles.katanaReveal}
          variants={{
            hidden: { opacity: 0, x: 24, y: 24, rotate: 140 },
            shown: { opacity: 1, x: 0, y: 0, rotate: 135 },
          }}
          transition={reduceMotion ? { duration: 0 } : T.katana}
        >
          <div className={styles.katanaFloat}>
            <motion.img src="/hero-katana.png" alt="" className={styles.katana} style={parallax.katana} />
          </div>
        </motion.div>
        <motion.div className={styles.portraitLayer} style={parallax.moon}>
          <div className={styles.moonGlow} />
          <motion.div
            className={styles.bloodMoon}
            variants={{ hidden: { opacity: 0, scale: 0.92 }, shown: { opacity: 1, scale: 1 } }}
            transition={T.moon}
          >
            <div className={styles.moonSurface}>
              <svg className={styles.moonSigil} viewBox="0 0 1000 1000" aria-hidden="true">
                <g className={styles.outerRing}>
                  <circle cx="500" cy="500" r="442" />
                  <circle className={styles.ringFine} cx="500" cy="500" r="408" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <g key={`outer-${angle}`} transform={`rotate(${angle} 500 500)`}>
                      <path className={styles.tomoe} d="M500 64 C548 60 574 84 574 117 C574 149 552 169 526 162 C502 156 497 131 517 116 C537 101 530 81 500 64Z" />
                    </g>
                  ))}
                </g>
                <g className={styles.middleRing}>
                  <circle cx="500" cy="500" r="330" />
                  <circle className={styles.ringFine} cx="500" cy="500" r="300" />
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <g key={`middle-${angle}`} transform={`rotate(${angle} 500 500)`}>
                      <path className={styles.tomoe} d="M500 208 C535 205 554 222 554 246 C554 269 537 283 518 278 C500 273 496 256 511 245 C526 234 521 218 500 208Z" />
                    </g>
                  ))}
                </g>
                <g className={styles.innerRing}>
                  <circle cx="500" cy="500" r="205" />
                  <circle className={styles.ringFine} cx="500" cy="500" r="181" />
                  {[45, 135, 225, 315].map((angle) => (
                    <g key={`inner-${angle}`} transform={`rotate(${angle} 500 500)`}>
                      <path className={styles.tomoe} d="M500 348 C525 346 539 359 539 377 C539 394 526 405 512 401 C498 397 495 379 507 372 C518 365 516 354 500 348Z" />
                    </g>
                  ))}
                </g>
                <circle className={styles.coreRing} cx="500" cy="500" r="260" />
                <circle className={styles.coreMark} cx="500" cy="500" r="36" />
                <circle className={styles.coreDot} cx="500" cy="500" r="9" />
              </svg>
            </div>
            <div className={styles.moonParticles}>
              <span />
              <span />
              <span />
            </div>
          </motion.div>
        </motion.div>
        <motion.div className={styles.portraitLayer} style={parallax.portrait}>
          <motion.div className={styles.portraitReveal} variants={PORTRAIT_REVEAL} transition={T.portrait}>
            {/* Sky is keyed out by #manga-ink-keyed, so only the figure is drawn */}
            <img
              src="/hero-portrait.jpg"
              width="1000"
              height="1000"
              decoding="async"
              alt=""
              className={styles.artPhoto}
            />
            <div className={styles.screentone} />
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.container}>
        {/* Top row: chapter ID block (left) + tagline (right) */}
        <div className={styles.topRow}>
          <motion.div className={styles.idBlock} variants={fadeSlide(-24)} transition={T.notes(0)}>
            <span className={styles.jpTag} aria-hidden="true">
              ソナル
            </span>
            <div className={styles.idStack}>
              <span className={styles.vol}>VOL. 01</span>
              <span className={styles.chapter}>CHAPTER 001</span>
              <span className={styles.roleTag}>FULL STACK ENGINEER</span>
            </div>
          </motion.div>

          <motion.div className={styles.tagline} variants={fadeSlide(24)} transition={T.notes(1)}>
            <p>
              BUILDING DIGITAL WORLDS,
              <br />
              ONE LINE AT A TIME
            </p>
            <span className={styles.taglineRule} aria-hidden="true">
              <span>✦</span>
              <span>✦</span>
            </span>
          </motion.div>
        </div>

        <motion.div className={styles.markerRow} variants={fadeSlide(-24)} transition={T.notes(2)}>
          <svg className={styles.crosshair} viewBox="0 0 400 24" aria-hidden="true">
            <circle cx="18" cy="12" r="7" />
            <path d="M18 0 V24 M6 12 H30 M36 12 H372 M384 4 V20 M376 12 H392" />
          </svg>
          {onReplayDomain && (
            <button
              type="button"
              className={styles.replayBtn}
              onClick={onReplayDomain}
              title="Replay Domain Expansion intro"
            >
              ↻ <span lang="ja">領域展開</span> REPLAY
            </button>
          )}
        </motion.div>

        {/* Layer 4: giant name, split around the face */}
        <motion.h1
          className={styles.title}
          aria-label="Sonal Sai"
          style={parallax.title}
          variants={{ hidden: { textShadow: SHADOW_OFF }, shown: { textShadow: SHADOW_ON } }}
          transition={T.shadow}
        >
          {["SONAL", "SAI"].map((word, i) => (
            <span key={word} className={styles.titleMask} aria-hidden="true">
              <motion.span
                className={`${styles.titleWord} ${styles[`word${word}`]}`}
                variants={{ hidden: { y: "110%" }, shown: { y: 0 } }}
                transition={T.word(i)}
              >
                {heroReady ? <ScrambleText text={word} speed={28} scrambleOnHover /> : word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Layer 6: intro + CTAs */}
        <div className={styles.info}>
          <motion.p className={styles.infoHead} variants={rise} transition={T.info(0)}>
            I DESIGN &amp; BUILD DIGITAL EXPERIENCES
          </motion.p>
          <motion.p className={styles.infoSub} variants={rise} transition={T.info(1)}>
            Frontend-focused engineer crafting thoughtful interfaces and real-time experiences.
          </motion.p>
          <motion.div className={styles.actions} variants={rise} transition={T.info(2)}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnSolid}`}
              onClick={() => scrollToSection("projects")}
            >
              <span>View Projects</span>
              <BsArrowRight />
            </button>
            <a
              href={`${import.meta.env.BASE_URL}SonalSai_Full_Stack_Developer_Resume.pdf`}
              download="SonalSai_Full_Stack_Developer_Resume.pdf"
              className={`${styles.btn} ${styles.btnOutline}`}
            >
              <span>Download CV</span>
              <HiDownload />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom technology ticker */}
      <motion.div
        className={styles.tickerBand}
        aria-hidden="true"
        variants={{ hidden: { y: "100%" }, shown: { y: 0 } }}
        transition={T.ticker}
      >
        <span className={styles.tickerStar}>✦</span>
        <div className={styles.tickerViewport}>
          <div className={`${styles.tickerTrack} ${heroReady ? styles.tickerLive : ""}`}>
            {[...profileSummary.tickerItems, ...profileSummary.tickerItems].map((item, i) => (
              <span key={`${item}-${i}`} className={styles.tickerItem}>
                {item}
                <span className={styles.tickerSep}>/</span>
              </span>
            ))}
          </div>
        </div>
        <span className={styles.tickerSlashes} />
      </motion.div>
    </motion.section>
  );
};

HeroSection.propTypes = {
  heroReady: PropTypes.bool,
  onReplayDomain: PropTypes.func,
};

export default HeroSection;
