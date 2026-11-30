import { Fragment, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  profileSummary,
  dossierEntries,
} from "../../constants/data";
import { scrollToSection } from "../../utils/scrollToSection";
import LivingBlade from "./LivingBlade";
import GitHubContributions from "./GitHubContributions";
import { prefersReducedMotion } from "../../utils/mangaMotion";
import {
  clipMaskWipe,
  depthParallax,
  gsap,
  revealMaskedText,
  useEditorialScope,
} from "../../utils/editorialMotion";
import styles from "./AboutSection.module.scss";

const SVG_NS = "http://www.w3.org/2000/svg";
const PORTRAIT_VB_W = 900;
const PORTRAIT_VB_H = 1260;
const TRAIL_LIFETIME_MS = 1350;
const TRAIL_MAX_SEGMENTS = 140;

const ATMOSPHERE_PARTICLES = [
  { id: "p1", left: "8%", top: "18%", size: 2, duration: 15, delay: 0, tone: "ivory" },
  { id: "p2", left: "16%", top: "62%", size: 3, duration: 19, delay: 2.5, tone: "crimson" },
  { id: "p3", left: "34%", top: "14%", size: 2, duration: 16, delay: 4, tone: "ivory" },
  { id: "p4", left: "44%", top: "74%", size: 2.5, duration: 18, delay: 1.5, tone: "crimson" },
  { id: "p5", left: "66%", top: "24%", size: 2, duration: 14, delay: 3, tone: "ivory" },
  { id: "p6", left: "78%", top: "58%", size: 3, duration: 17, delay: 0.8, tone: "crimson" },
  { id: "p7", left: "91%", top: "32%", size: 2, duration: 15, delay: 2, tone: "ivory" },
];

const WORD_VARIANT_CLASS = {
  chip: styles.wordJpChip,
  stamp: styles.wordJpStamp,
  hero: styles.wordJpHero,
};

/** Renders one independently hoverable word that swaps cleanly to Japanese in place. */
const HoverWord = ({
  token,
  activeWordId,
  onWordHover,
  variant = "chip",
  className = "",
}) => {
  if (!token.jp) {
    return <span>{token.en}</span>;
  }
  const active = activeWordId === token.id;
  const toneClass =
    token.tone === "crimson"
      ? styles.termCrimson
      : token.tone === "ivory"
        ? styles.termIvory
        : "";

  return (
    <span
      className={`${styles.wordSwap} ${toneClass} ${
        active ? styles.wordActive : ""
      } ${className}`}
      data-about-word-id={token.id}
      onMouseEnter={() => onWordHover(token.id)}
      onMouseLeave={() => onWordHover(null)}
    >
      <span className={styles.wordEn} aria-hidden={active}>
        {token.en}
      </span>
      <span
        className={`${styles.wordJp} ${WORD_VARIANT_CLASS[variant]}`}
        aria-hidden={!active}
        lang="ja"
      >
        {token.jp}
      </span>
    </span>
  );
};

HoverWord.propTypes = {
  token: PropTypes.shape({
    id: PropTypes.string.isRequired,
    en: PropTypes.string.isRequired,
    jp: PropTypes.string,
    tone: PropTypes.string,
  }).isRequired,
  activeWordId: PropTypes.string,
  onWordHover: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(["chip", "stamp", "hero"]),
  className: PropTypes.string,
};

const renderWordTokens = (tokens, activeWordId, onWordHover, variant = "chip") =>
  tokens.map((token, idx) => (
    <Fragment key={token.id}>
      {idx > 0 ? " " : null}
      <HoverWord
        token={token}
        activeWordId={activeWordId}
        onWordHover={onWordHover}
        variant={variant}
      />
    </Fragment>
  ));

const renderCountTokens = (text) => {
  if (!text) return text;
  // Wraps "15+" and "7.8" cleanly for GSAP Databook stat count-ups without inventing metrics
  return text.split(/(15\+|7\.8)/g).map((part, idx) => {
    if (part === "15+") {
      return (
        <span
          key={`cnt-${idx}`}
          data-count-target="15"
          data-count-decimals="0"
          data-count-suffix="+"
        >
          15+
        </span>
      );
    }
    if (part === "7.8") {
      return (
        <span
          key={`cnt-${idx}`}
          data-count-target="7.8"
          data-count-decimals="1"
          data-count-suffix=""
        >
          7.8
        </span>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
};

const AboutSection = () => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const portraitTrackRef = useRef(null);
  const trailGroupRef = useRef(null);
  const trailStateRef = useRef({
    nodes: [],
    lastPoint: null,
    rafId: 0,
  });
  const reduceMotion = prefersReducedMotion();
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeWordId, setActiveWordId] = useState(null);

  useEffect(() => {
    const syncViewportMode = () => {
      setIsMobileView(window.innerWidth <= 920);
    };
    syncViewportMode();
    window.addEventListener("resize", syncViewportMode, { passive: true });
    return () => window.removeEventListener("resize", syncViewportMode);
  }, []);

  // GSAP + ScrollTrigger editorial choreography for Intro, Portrait, Parallax, and Databook
  useEditorialScope(sectionRef, ({ conditions, scope }) => {
    const { desktop, tablet, reduced } = conditions;
    const parallaxScale = desktop ? 1 : tablet ? 0.5 : 0;

    if (reduced) {
      gsap.set(
        scope.querySelectorAll(
          "[data-about-portrait], [data-about-strike], [data-about-word], [data-about-fade], [data-dossier-cell]"
        ),
        { clearProps: "all", opacity: 1 }
      );
      return undefined;
    }

    // 1. Background watermark & halftone depth parallax
    const watermarkEl = scope.querySelector("[data-about-watermark]");
    if (watermarkEl && parallaxScale > 0) {
      depthParallax(watermarkEl, {
        trigger: scope,
        fromY: -22 * parallaxScale,
        toY: 22 * parallaxScale,
        scrub: 0.65,
      });
    }

    scope.querySelectorAll("[data-about-halftone]").forEach((el, idx) => {
      if (parallaxScale > 0) {
        depthParallax(el, {
          trigger: scope,
          fromY: (idx % 2 === 0 ? -12 : 12) * parallaxScale,
          toY: (idx % 2 === 0 ? 12 : -12) * parallaxScale,
          scrub: 0.7,
        });
      }
    });

    // 2. Portrait editorial wipe + restrained portrait/edge parallax
    const portraitPanel = scope.querySelector("[data-about-portrait]");
    if (portraitPanel) {
      clipMaskWipe(portraitPanel, {
        direction: "diagonal",
        trigger: portraitPanel,
        start: "top 82%",
        duration: 0.9,
        scaleFrom: 1.06,
      });
    }

    const portraitImg = scope.querySelector("[data-about-portrait-img]");
    const portraitAura = scope.querySelector("[data-about-aura]");
    const portraitEdge = scope.querySelector("[data-about-edge]");
    if (parallaxScale > 0) {
      if (portraitImg) {
        depthParallax(portraitImg, {
          trigger: portraitPanel || scope,
          fromY: -12 * parallaxScale,
          toY: 12 * parallaxScale,
          scrub: 0.6,
        });
      }
      if (portraitAura) {
        depthParallax(portraitAura, {
          trigger: portraitPanel || scope,
          fromY: 14 * parallaxScale,
          toY: -14 * parallaxScale,
          scrub: 0.6,
        });
      }
      if (portraitEdge) {
        depthParallax(portraitEdge, {
          trigger: portraitPanel || scope,
          fromY: -10 * parallaxScale,
          toY: 10 * parallaxScale,
          scrub: 0.6,
        });
      }
    }

    // Desktop mouse pointer depth on portrait aura & halftone edge
    let cleanupPointer = null;
    if (desktop && window.matchMedia("(pointer: fine)").matches && (portraitAura || portraitEdge)) {
      const auraX = portraitAura ? gsap.quickTo(portraitAura, "x", { duration: 0.5, ease: "power3.out" }) : null;
      const auraY = portraitAura ? gsap.quickTo(portraitAura, "y", { duration: 0.5, ease: "power3.out" }) : null;
      const edgeX = portraitEdge ? gsap.quickTo(portraitEdge, "x", { duration: 0.5, ease: "power3.out" }) : null;
      const edgeY = portraitEdge ? gsap.quickTo(portraitEdge, "y", { duration: 0.5, ease: "power3.out" }) : null;

      const onMove = (e) => {
        const r = scope.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        auraX?.(nx * -14);
        auraY?.(ny * -10);
        edgeX?.(nx * 6);
        edgeY?.(ny * 5);
      };
      const onLeave = () => {
        auraX?.(0);
        auraY?.(0);
        edgeX?.(0);
        edgeY?.(0);
      };
      scope.addEventListener("pointermove", onMove, { passive: true });
      scope.addEventListener("pointerleave", onLeave, { passive: true });
      cleanupPointer = () => {
        scope.removeEventListener("pointermove", onMove);
        scope.removeEventListener("pointerleave", onLeave);
      };
    }

    // 3. Intro Strike + Masked Editorial Heading + Narrative Lines
    const introTarget = introRef.current || scope;
    const strikeEl = scope.querySelector("[data-about-strike]");
    if (strikeEl) {
      gsap.fromTo(
        strikeEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: { trigger: introTarget, start: "top 80%", once: true },
        }
      );
    }

    const introWords = scope.querySelectorAll("[data-about-word]");
    if (introWords.length) {
      revealMaskedText(introWords, {
        trigger: introTarget,
        start: "top 80%",
        stagger: 0.1,
        duration: 0.65,
      });
    }

    const fadeEls = scope.querySelectorAll("[data-about-fade]");
    if (fadeEls.length) {
      gsap.fromTo(
        fadeEls,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: introTarget, start: "top 78%", once: true },
        }
      );
    }

    // 4. Databook Cells Entrance + Divider Draw + Live Number Count-ups
    const dossierGrid = scope.querySelector("[data-dossier-grid]");
    const dossierRule = scope.querySelector("[data-dossier-rule]");
    if (dossierRule) {
      gsap.fromTo(
        dossierRule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: dossierGrid || dossierRule, start: "top 84%", once: true },
        }
      );
    }

    const cells = scope.querySelectorAll("[data-dossier-cell]");
    if (cells.length) {
      gsap.fromTo(
        cells,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.58,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: dossierGrid, start: "top 82%", once: true },
        }
      );
    }

    scope.querySelectorAll("[data-count-target]").forEach((el) => {
      const target = Number.parseFloat(el.getAttribute("data-count-target") || "0");
      const decimals = Number.parseInt(el.getAttribute("data-count-decimals") || "0", 10);
      const suffix = el.getAttribute("data-count-suffix") || "";
      const state = { val: 0 };

      gsap.to(state, {
        val: target,
        duration: 1.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: dossierGrid || el,
          start: "top 82%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${
            decimals > 0 ? state.val.toFixed(decimals) : Math.round(state.val)
          }${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${
            decimals > 0 ? target.toFixed(decimals) : Math.round(target)
          }${suffix}`;
        },
      });
    });

    return () => {
      cleanupPointer?.();
    };
  }, []);

  useEffect(() => {
    const state = trailStateRef.current;
    return () => {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      state.nodes.length = 0;
      state.lastPoint = null;
    };
  }, []);

  const stepManhwaTrail = () => {
    const state = trailStateRef.current;
    const now = performance.now();
    let writeIdx = 0;

    for (let i = 0; i < state.nodes.length; i += 1) {
      const entry = state.nodes[i];
      const progress = (now - entry.bornAt) / TRAIL_LIFETIME_MS;
      if (progress >= 1) {
        entry.el.remove();
        continue;
      }
      // Hold full saturation briefly along fresh stroke, then ease smoothly back to monochrome ink
      const fade = progress < 0.18 ? 1 : 1 - (progress - 0.18) / 0.82;
      entry.el.setAttribute("stroke-opacity", (fade * fade).toFixed(3));
      state.nodes[writeIdx] = entry;
      writeIdx += 1;
    }
    state.nodes.length = writeIdx;

    if (writeIdx > 0) {
      state.rafId = window.requestAnimationFrame(stepManhwaTrail);
    } else {
      state.rafId = 0;
    }
  };

  const toPortraitSvgPoint = (e) => {
    const track = portraitTrackRef.current;
    if (!track) return null;
    const rect = track.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * PORTRAIT_VB_W,
      y: ((e.clientY - rect.top) / rect.height) * PORTRAIT_VB_H,
    };
  };

  const appendManhwaStroke = (from, to) => {
    const group = trailGroupRef.current;
    if (!group) return;
    const state = trailStateRef.current;

    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", from.x.toFixed(1));
    line.setAttribute("y1", from.y.toFixed(1));
    line.setAttribute("x2", to.x.toFixed(1));
    line.setAttribute("y2", to.y.toFixed(1));
    line.setAttribute("stroke", "#ffffff");
    line.setAttribute("stroke-width", "96");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-opacity", "1");

    group.appendChild(line);
    state.nodes.push({ el: line, bornAt: performance.now() });

    if (state.nodes.length > TRAIL_MAX_SEGMENTS) {
      const stale = state.nodes.shift();
      stale?.el.remove();
    }
    if (!state.rafId) {
      state.rafId = window.requestAnimationFrame(stepManhwaTrail);
    }
  };

  const canPaintManhwaPath = (e) => {
    if (reduceMotion || e.pointerType === "touch") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  };

  const handlePortraitPointerEnter = (e) => {
    if (!canPaintManhwaPath(e)) return;
    const point = toPortraitSvgPoint(e);
    if (!point) return;
    trailStateRef.current.lastPoint = point;
    appendManhwaStroke(point, { x: point.x + 0.1, y: point.y });
  };

  const handlePortraitPointerMove = (e) => {
    if (!canPaintManhwaPath(e)) return;
    const point = toPortraitSvgPoint(e);
    if (!point) return;

    const prev = trailStateRef.current.lastPoint;
    if (!prev) {
      trailStateRef.current.lastPoint = point;
      appendManhwaStroke(point, { x: point.x + 0.1, y: point.y });
      return;
    }

    if (Math.hypot(point.x - prev.x, point.y - prev.y) < 3) return;
    appendManhwaStroke(prev, point);
    trailStateRef.current.lastPoint = point;
  };

  const handlePortraitPointerLeave = () => {
    trailStateRef.current.lastPoint = null;
  };

  const handleWordHover = (wordId) => {
    if (
      wordId &&
      !window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    setActiveWordId(wordId);
  };

  const handleProjectSelect = (projectId) => {
    const targetId = document.getElementById(`project-${projectId}`)
      ? `project-${projectId}`
      : "projects";
    scrollToSection(targetId);
  };

  const desktopMotion = !reduceMotion && !isMobileView;

  return (
    <section ref={sectionRef} className={styles.about} id="about">
      {/* Background Parallax Japanese Watermark, Subtle Particles & Halftones */}
      <div
        className={styles.parallaxWatermark}
        data-about-watermark
        aria-hidden="true"
      >
        物語 // ORIGIN ARC
      </div>

      {desktopMotion && (
        <div className={styles.atmosphereParticles} aria-hidden="true">
          {ATMOSPHERE_PARTICLES.map((p) => (
            <span
              key={p.id}
              className={`${styles.dustSpeck} ${
                p.tone === "crimson" ? styles.dustCrimson : ""
              }`}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      <div
        className={styles.halftoneTopRight}
        data-about-halftone
        aria-hidden="true"
      />
      <div
        className={styles.halftoneMidLeft}
        data-about-halftone
        aria-hidden="true"
      />

      {/* Ambient interactive Living Blade centerpiece on far right */}
      <div data-cursor="blade">
        <LivingBlade sectionRef={sectionRef} />
      </div>

      <div className={styles.container}>
        {/* ================= SECTION 1 — MANGA CHARACTER INTRODUCTION ================= */}
        <div className={styles.introBlock}>
          <div className={styles.speedStrikeWrap} aria-hidden="true">
            <div className={styles.speedStrike} data-about-strike />
          </div>

          <div ref={introRef} className={styles.introGrid}>
            {/* Left Portrait Column (~40% desktop width) */}
            <div className={styles.portraitParallaxWrap}>
              <div
                className={styles.portraitAura}
                data-about-aura
                aria-hidden="true"
              />
              <figure
                className={styles.portraitPanel}
                data-about-portrait
                onPointerEnter={handlePortraitPointerEnter}
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={handlePortraitPointerLeave}
              >
                <div
                  ref={portraitTrackRef}
                  className={styles.portraitTrack}
                  data-about-portrait-img
                >
                  <img
                    src="/IMG_9819.jpeg"
                    width="900"
                    height="1600"
                    decoding="async"
                    alt="Sonal Sai — Full Stack Software Engineer"
                    className={styles.portraitImg}
                  />
                  <svg
                    className={styles.portraitManhwaSvg}
                    viewBox={`0 0 ${PORTRAIT_VB_W} ${PORTRAIT_VB_H}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <filter
                        id="manhwa-trail-soft"
                        filterUnits="userSpaceOnUse"
                        x="-40"
                        y="-40"
                        width={PORTRAIT_VB_W + 80}
                        height={PORTRAIT_VB_H + 80}
                      >
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.032"
                          numOctaves="2"
                          seed="7"
                          result="brushNoise"
                        />
                        <feDisplacementMap
                          in="SourceGraphic"
                          in2="brushNoise"
                          scale="18"
                          xChannelSelector="R"
                          yChannelSelector="G"
                          result="brushedPath"
                        />
                        <feGaussianBlur in="brushedPath" stdDeviation="1.8" />
                      </filter>
                      <mask
                        id="about-manhwa-trail"
                        maskUnits="userSpaceOnUse"
                        x="0"
                        y="0"
                        width={PORTRAIT_VB_W}
                        height={PORTRAIT_VB_H}
                      >
                        <rect
                          x="0"
                          y="0"
                          width={PORTRAIT_VB_W}
                          height={PORTRAIT_VB_H}
                          fill="#000000"
                        />
                        <g
                          ref={trailGroupRef}
                          filter="url(#manhwa-trail-soft)"
                        />
                      </mask>
                    </defs>
                    <image
                      href="/IMG_9819.jpeg"
                      x="0"
                      y="-153"
                      width="900"
                      height="1600"
                      preserveAspectRatio="none"
                      filter="url(#manhwa-color)"
                      mask="url(#about-manhwa-trail)"
                    />
                  </svg>
                </div>
                <div
                  className={styles.portraitEdgeTone}
                  data-about-edge
                  aria-hidden="true"
                />
                <figcaption className={styles.portraitPlate}>
                  <span className={styles.plateJp}>登場人物</span>
                  <span className={styles.plateName}>SONAL SAI</span>
                </figcaption>
              </figure>
            </div>

            {/* Right Editorial Column */}
            <div className={styles.introEditorial} data-about-editorial>
              <div className={styles.introMetaBar} data-about-fade>
                <span className={styles.metaFileTag}>
                  {renderWordTokens(
                    profileSummary.aboutTokens.file,
                    activeWordId,
                    handleWordHover
                  )}
                </span>
                <span className={styles.verticalJp} aria-hidden="true">
                  ソナル・サイ・紹介
                </span>
              </div>

              <div className={styles.headlineGroup}>
                <div className={styles.identityRow} data-about-fade>
                  <span className={styles.identityStamp}>
                    {renderWordTokens(
                      profileSummary.aboutTokens.chapter,
                      activeWordId,
                      handleWordHover,
                      "stamp"
                    )}
                  </span>
                  <span className={styles.identitySub}>
                    {renderWordTokens(
                      profileSummary.aboutTokens.role,
                      activeWordId,
                      handleWordHover
                    )}
                  </span>
                </div>

                <div className={styles.heroHeadingWrap}>
                  <h2 className={styles.heroHeading} aria-label="WHO AM I?">
                    {profileSummary.aboutTokens.heading.map((token, idx) => (
                      <Fragment key={token.id}>
                        {idx > 0 ? " " : null}
                        <span className={styles.headingWordMask}>
                          <span
                            className={`${styles.headingWord} ${
                              token.accent ? styles.headingWordAccent : ""
                            }`}
                            data-about-word
                          >
                            <HoverWord
                              token={token}
                              activeWordId={activeWordId}
                              onWordHover={handleWordHover}
                              variant="hero"
                            />
                          </span>
                        </span>
                      </Fragment>
                    ))}
                  </h2>
                </div>
              </div>

              <div className={styles.narrativeStack}>
                {profileSummary.aboutTokens.paragraphs.map((tokens, idx) => (
                  <p
                    key={`about-p-${idx}`}
                    className={styles.narrativeLine}
                    data-about-fade
                  >
                    {renderWordTokens(tokens, activeWordId, handleWordHover)}
                  </p>
                ))}
                <p className={styles.narrativeMotto} data-about-fade>
                  {renderWordTokens(
                    profileSummary.aboutTokens.motto,
                    activeWordId,
                    handleWordHover
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2 — CHARACTER DOSSIER ================= */}
        <div className={styles.dossierBlock}>
          <div className={styles.subSectionHead}>
            <div>
              <span className={styles.subKicker}>
                {"CHARACTER DOSSIER // キャラクターデータ"}
              </span>
              <h3 className={styles.subTitle}>DATABOOK RECORD</h3>
            </div>
            <span
              className={styles.headRule}
              data-dossier-rule
              aria-hidden="true"
            />
          </div>

          <dl className={styles.dossierGrid} data-dossier-grid>
            {dossierEntries.map((entry) => (
              <div
                key={entry.code}
                className={styles.dossierCell}
                data-dossier-cell
              >
                <div className={styles.cellTop}>
                  <span className={styles.cellCode}>{entry.code}</span>
                  <dt className={styles.cellLabel}>{entry.label}</dt>
                  <span className={styles.cellJp}>{entry.jp}</span>
                </div>

                <dd className={styles.cellBody}>
                  <div className={styles.cellMetaBar}>
                    {entry.period && (
                      <span className={styles.cellPeriodBadge}>{entry.period}</span>
                    )}
                    {entry.badge && (
                      <span className={styles.cellIdBadge}>
                        {renderCountTokens(entry.badge)}
                      </span>
                    )}
                  </div>

                  <p className={styles.cellHighlight}>
                    {renderCountTokens(entry.highlight)}
                  </p>

                  {entry.meta && <p className={styles.cellMetaText}>{entry.meta}</p>}

                  {entry.projects && (
                    <div
                      className={styles.dossierProjectList}
                      aria-label="Personal projects"
                    >
                      {entry.projects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          className={styles.dossierProjectChip}
                          onClick={() => handleProjectSelect(proj.id)}
                          aria-label={`Jump to ${proj.name} project`}
                        >
                          <span>{proj.name}</span>
                          <span className={styles.chipArrow} aria-hidden="true">
                            &rarr;
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <GitHubContributions />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
