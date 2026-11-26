import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion, useScroll, useSpring } from "framer-motion";
import styles from "./MangaChapterSpine.module.scss";
import { scrollToSection } from "../../utils/scrollToSection";

const CHAPTERS = [
  { id: "hero", code: "01", label: "COVER" },
  { id: "about", code: "02", label: "STORY" },
  { id: "skills", code: "03", label: "ARSENAL" },
  { id: "projects", code: "04", label: "CHAPTERS" },
];

/**
 * Global manga volume reading progress bar, optional right-edge chapter spine,
 * and shared SVG displacement filter for the scrolled liquid-glass navbar.
 */
const MangaChapterSpine = ({ showSpine = true, ready = true }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        if (marker >= el.offsetTop && marker < el.offsetTop + el.offsetHeight) {
          setActiveId(ch.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Shared lightweight SVG displacement filter for Liquid Glass UI accents */}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
      >
        <defs>
          <filter id="manga-liquid-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.025"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          {/* Photo -> manga screentone: grayscale, posterized ink tones, edge linework */}
          <filter
            id="manga-ink"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix type="saturate" values="0" result="gray" />
            <feComponentTransfer in="gray" result="tone">
              <feFuncR type="discrete" tableValues="0.06 0.06 0.36 0.72 0.95 0.95" />
              <feFuncG type="discrete" tableValues="0.06 0.06 0.35 0.7 0.92 0.92" />
              <feFuncB type="discrete" tableValues="0.06 0.06 0.33 0.66 0.87 0.87" />
            </feComponentTransfer>
            <feConvolveMatrix
              in="gray"
              order="3"
              kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
              edgeMode="duplicate"
              result="edge"
            />
            <feComponentTransfer in="edge" result="ink">
              <feFuncR type="linear" slope="-6" intercept="1" />
              <feFuncG type="linear" slope="-6" intercept="1" />
              <feFuncB type="linear" slope="-6" intercept="1" />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
            <feBlend in="tone" in2="ink" mode="multiply" />
          </filter>
          <filter
            id="manga-ink-keyed"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            {/* Blue-sky key: alpha = 2.4*(R - B) + 1.1, so sky -> 0, skin/hair/clothes -> 1 */}
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 -2.4 0 1.1"
              result="key"
            />
            <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="raw" />
            {/* Phone-camera noise would otherwise ink into speckle */}
            <feGaussianBlur in="raw" stdDeviation="0.8" result="soft" />
            {/* Lift shadows so low-light eye sockets ink as grey, not solid black */}
            <feComponentTransfer in="soft" result="gray">
              <feFuncR type="gamma" exponent="0.6" />
              <feFuncG type="gamma" exponent="0.6" />
              <feFuncB type="gamma" exponent="0.6" />
            </feComponentTransfer>
            <feComponentTransfer in="gray" result="tone">
              <feFuncR type="discrete" tableValues="0.06 0.06 0.36 0.72 0.95 0.95" />
              <feFuncG type="discrete" tableValues="0.06 0.06 0.35 0.7 0.92 0.92" />
              <feFuncB type="discrete" tableValues="0.06 0.06 0.33 0.66 0.87 0.87" />
            </feComponentTransfer>
            <feConvolveMatrix
              in="gray"
              order="3"
              kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
              edgeMode="duplicate"
              result="edge"
            />
            <feComponentTransfer in="edge" result="ink">
              <feFuncR type="linear" slope="-6" intercept="1" />
              <feFuncG type="linear" slope="-6" intercept="1" />
              <feFuncB type="linear" slope="-6" intercept="1" />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
            <feBlend in="tone" in2="ink" mode="multiply" result="manga" />
            <feComposite in="manga" in2="key" operator="in" />
          </filter>
          {/* Rough ink edge + speckled print holes for the hero's red circle */}
          <filter id="ink-distress" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="3" result="warp" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="warp"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
              result="rough"
            />
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="11" result="grain" />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -40 32.4"
              result="holes"
            />
            <feComposite in="rough" in2="holes" operator="in" />
          </filter>
        </defs>
      </svg>

      {/* Top Manga Volume Progress Bar */}
      <div className={styles.topTrack} aria-hidden="true">
        <motion.div className={styles.topFill} style={{ scaleX }} />
      </div>

      {/* Desktop Chapter Index Spine */}
      {showSpine && (
        <motion.aside
          className={styles.spine}
          aria-label="Chapter Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          // Appears after the Hero entrance finishes.
          transition={{ duration: 0.4, delay: ready ? 1.1 : 0 }}
        >
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToSection(ch.id)}
                className={`${styles.marker} ${isActive ? styles.active : ""}`}
                title={`CH.${ch.code} ${ch.label}`}
              >
                <span className={styles.code}>CH.{ch.code}</span>
                <span className={styles.dot}>
                  {isActive && (
                    <motion.span
                      layoutId="spineActiveDot"
                      className={styles.activeDot}
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </motion.aside>
      )}
    </>
  );
};

MangaChapterSpine.propTypes = {
  showSpine: PropTypes.bool,
  ready: PropTypes.bool,
};

export default MangaChapterSpine;
