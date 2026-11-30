import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion, useScroll, useSpring } from "framer-motion";
import styles from "./MangaChapterSpine.module.scss";
import { scrollToSection } from "../../utils/scrollToSection";

const CHAPTERS = [
  { id: "hero", code: "01", label: "Cover" },
  { id: "about", code: "02", label: "About" },
  { id: "disciplines", code: "03", label: "Disciplines" },
  { id: "projects", code: "04", label: "Projects" },
  { id: "experience", code: "05", label: "Experience" },
  { id: "contact", code: "06", label: "Contact" },
];

/**
 * Global manga reading progress bar, vertical CH.01-CH.06 chapter navigation,
 * and shared SVG ink/displacement filters.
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
      const triggerLine = window.innerHeight * 0.42;
      for (let i = CHAPTERS.length - 1; i >= 0; i -= 1) {
        const ch = CHAPTERS[i];
        const el = document.getElementById(ch.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          setActiveId(ch.id);
          return;
        }
      }
      setActiveId("hero");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Shared lightweight SVG filters */}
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
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 -2.4 0 1.1"
              result="key"
            />
            <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="raw" />
            <feGaussianBlur in="raw" stdDeviation="0.8" result="soft" />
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

          {/* Colored manhwa / webtoon treatment: vibrant cel-shading + crisp contour ink */}
          <filter
            id="manhwa-color"
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              type="saturate"
              values="1.68"
              in="SourceGraphic"
              result="sat"
            />
            <feComponentTransfer in="sat" result="lifted">
              <feFuncR type="gamma" amplitude="1.04" exponent="0.90" offset="0.01" />
              <feFuncG type="gamma" amplitude="1.03" exponent="0.92" offset="0.01" />
              <feFuncB type="gamma" amplitude="1.05" exponent="0.90" offset="0.02" />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
            <feGaussianBlur in="lifted" stdDeviation="1.0" result="smooth" />
            <feComponentTransfer in="smooth" result="cel">
              <feFuncR
                type="discrete"
                tableValues="0.08 0.21 0.35 0.50 0.66 0.82 0.97"
              />
              <feFuncG
                type="discrete"
                tableValues="0.08 0.21 0.35 0.50 0.66 0.82 0.97"
              />
              <feFuncB
                type="discrete"
                tableValues="0.08 0.21 0.35 0.50 0.66 0.82 0.97"
              />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
            <feColorMatrix
              type="matrix"
              in="SourceGraphic"
              values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
              result="luma"
            />
            <feGaussianBlur in="luma" stdDeviation="0.48" result="lumaBlur" />
            <feConvolveMatrix
              in="lumaBlur"
              order="3"
              kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
              preserveAlpha="true"
              result="rawEdges"
            />
            <feComponentTransfer in="rawEdges" result="inkLines">
              <feFuncR type="linear" slope="-3.5" intercept="1.06" />
              <feFuncG type="linear" slope="-3.5" intercept="1.06" />
              <feFuncB type="linear" slope="-3.5" intercept="1.06" />
              <feFuncA type="linear" slope="0" intercept="1" />
            </feComponentTransfer>
            <feBlend in="cel" in2="inkLines" mode="multiply" />
          </filter>
        </defs>
      </svg>

      {/* Top Manga Volume Progress Bar */}
      <div className={styles.topTrack} aria-hidden="true">
        <motion.div className={styles.topFill} style={{ scaleX }} />
      </div>

      {/* Slim Primary Vertical Chapter Selector (CH.01 - CH.04) */}
      {showSpine && (
        <motion.nav
          className={styles.spine}
          aria-label="Chapter Navigation"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: ready ? 1 : 0, x: ready ? 0 : 10 }}
          transition={{ duration: 0.35, delay: ready ? 0.9 : 0 }}
        >
          <span className={styles.spineRail} aria-hidden="true" />
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToSection(ch.id)}
                className={`${styles.marker} ${isActive ? styles.active : ""}`}
                title={`CH.${ch.code} — ${ch.label}`}
                aria-label={`CH.${ch.code} ${ch.label}`}
                aria-current={isActive ? "location" : undefined}
              >
                <span className={styles.hoverLine} aria-hidden="true" />
                <span className={styles.code}>
                  <span className={styles.prefix}>CH.</span>
                  {ch.code}
                </span>
                <span className={styles.diamond} aria-hidden="true">
                  {isActive && (
                    <motion.span
                      layoutId="spineActiveDiamond"
                      className={styles.activeDiamond}
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </>
  );
};

MangaChapterSpine.propTypes = {
  showSpine: PropTypes.bool,
  ready: PropTypes.bool,
};

export default MangaChapterSpine;
