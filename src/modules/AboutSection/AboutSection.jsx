import { Fragment, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { BsArrowRight, BsEnvelope } from "react-icons/bs";
import MangaPanel from "../../components/MangaPanel/MangaPanel";
import {
  AUTHOR_EMAIL,
  profileSummary,
  dossierEntries,
  storyActs,
  engineeringPillars,
} from "../../constants/data";
import { scrollToSection } from "../../utils/scrollToSection";
import LivingBlade from "./LivingBlade";
import GitHubContributions from "./GitHubContributions";
import {
  viewportOnce,
  inkSpring,
  halftoneRevealVariants,
  staggerContainerVariants,
  staggerLineVariants,
  panelSlamVariants,
  prefersReducedMotion,
} from "../../utils/mangaMotion";
import styles from "./AboutSection.module.scss";

const ATMOSPHERE_PARTICLES = [
  { id: "p1", left: "8%", top: "18%", size: 2, duration: 15, delay: 0, tone: "ivory" },
  { id: "p2", left: "16%", top: "62%", size: 3, duration: 19, delay: 2.5, tone: "crimson" },
  { id: "p3", left: "34%", top: "14%", size: 2, duration: 16, delay: 4, tone: "ivory" },
  { id: "p4", left: "44%", top: "74%", size: 2.5, duration: 18, delay: 1.5, tone: "crimson" },
  { id: "p5", left: "66%", top: "24%", size: 2, duration: 14, delay: 3, tone: "ivory" },
  { id: "p6", left: "78%", top: "58%", size: 3, duration: 17, delay: 0.8, tone: "crimson" },
  { id: "p7", left: "91%", top: "32%", size: 2, duration: 15, delay: 2, tone: "ivory" },
];

const NARRATIVE_HIGHLIGHTS = [
  { term: "full-stack engineer", tone: "ivory" },
  { term: "scalable applications", tone: "crimson" },
  { term: "multi-tenant platforms", tone: "crimson" },
  { term: "real-time applications", tone: "ivory" },
  { term: "web and Android ecosystems", tone: "crimson" },
  { term: "system architecture", tone: "ivory" },
];

const HIGHLIGHT_REGEX = new RegExp(
  `(${NARRATIVE_HIGHLIGHTS.map((h) => h.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "g"
);

const TONE_BY_TERM = Object.fromEntries(NARRATIVE_HIGHLIGHTS.map((h) => [h.term, h.tone]));

const renderHighlightedText = (text) =>
  text.split(HIGHLIGHT_REGEX).map((part, idx) => {
    const tone = TONE_BY_TERM[part];
    if (!tone) return <Fragment key={idx}>{part}</Fragment>;
    return (
      <span
        key={`${part}-${idx}`}
        className={tone === "crimson" ? styles.termCrimson : styles.termIvory}
      >
        {part}
      </span>
    );
  });

const seqRise = (delay, distance = 12) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1], delay },
  },
});

const headingSettleVariants = {
  hidden: { opacity: 0, y: 18, scale: 1.09 },
  visible: (delay = 0.18) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 26,
      delay,
    },
  }),
};

const ActIllustration = ({ num }) => {
  switch (num) {
    case "01":
      return (
        <svg className={styles.actDiagram} viewBox="0 0 180 90" fill="none" aria-hidden="true">
          <circle cx="28" cy="45" r="9" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="90" cy="22" r="8" stroke="#E51E2A" strokeWidth="2.5" />
          <circle cx="90" cy="68" r="8" stroke="currentColor" strokeWidth="2.5" />
          <rect x="138" y="34" width="24" height="22" stroke="currentColor" strokeWidth="2.5" />
          <path d="M37 42 L82 24 M37 48 L82 66 M98 22 L138 40 M98 68 L138 50" stroke="currentColor" strokeWidth="2" />
          <path d="M12 78 H168" stroke="#E51E2A" strokeWidth="1.5" strokeDasharray="5 5" />
        </svg>
      );
    case "02":
      return (
        <svg className={styles.actDiagram} viewBox="0 0 180 90" fill="none" aria-hidden="true">
          <rect x="14" y="16" width="46" height="58" stroke="currentColor" strokeWidth="2.2" />
          <rect x="70" y="16" width="46" height="58" stroke="#E51E2A" strokeWidth="2.2" />
          <rect x="126" y="16" width="40" height="58" stroke="currentColor" strokeWidth="2.2" />
          <path d="M60 32 H70 M116 32 H126 M60 58 H70 M116 58 H126" stroke="#E51E2A" strokeWidth="2.5" />
          <path d="M22 30 H52 M22 44 H44 M78 30 H108 M78 44 H102 M134 30 H158" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg className={styles.actDiagramWide} viewBox="0 0 260 110" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="110" height="82" stroke="currentColor" strokeWidth="2.4" />
          <path d="M12 32 H122" stroke="currentColor" strokeWidth="2" />
          <path d="M28 52 L42 62 L28 72 M50 72 H76" stroke="#E51E2A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="140" y="14" width="108" height="36" stroke="currentColor" strokeWidth="2.2" />
          <rect x="140" y="60" width="50" height="36" stroke="#E51E2A" strokeWidth="2.2" />
          <rect x="198" y="60" width="50" height="36" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
  }
};

ActIllustration.propTypes = {
  num: PropTypes.string.isRequired,
};

const AbilityDiagram = ({ num }) => {
  switch (num) {
    case "01":
      return (
        <svg className={styles.abilitySvg} viewBox="0 0 72 44" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="38" height="28" stroke="currentColor" strokeWidth="2" />
          <path d="M3 13 H41" stroke="currentColor" strokeWidth="1.6" />
          <path d="M46 36 C54 10, 62 32, 69 8" stroke="#E51E2A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="69" cy="8" r="2.5" fill="#E51E2A" />
        </svg>
      );
    case "02":
      return (
        <svg className={styles.abilitySvg} viewBox="0 0 72 44" fill="none" aria-hidden="true">
          <rect x="4" y="8" width="18" height="28" stroke="currentColor" strokeWidth="2" />
          <rect x="30" y="4" width="16" height="14" stroke="#E51E2A" strokeWidth="2" />
          <rect x="30" y="26" width="16" height="14" stroke="currentColor" strokeWidth="2" />
          <rect x="54" y="14" width="14" height="16" stroke="currentColor" strokeWidth="2" />
          <path d="M22 18 L30 11 M22 26 L30 33 M46 11 L54 20 M46 33 L54 24" stroke="#E51E2A" strokeWidth="1.8" />
        </svg>
      );
    case "03":
      return (
        <svg className={styles.abilitySvg} viewBox="0 0 72 44" fill="none" aria-hidden="true">
          <path d="M36 4 L58 12 V23 C58 32 48 38 36 41 C24 38 14 32 14 23 V12 Z" stroke="currentColor" strokeWidth="2.2" />
          <path d="M26 22 L33 29 L47 15" stroke="#E51E2A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg className={styles.abilitySvg} viewBox="0 0 72 44" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="22" height="34" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="36" y="10" width="30" height="26" stroke="#E51E2A" strokeWidth="2" />
          <path d="M13 35 H21 M42 18 H60 M42 25 H54" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
};

AbilityDiagram.propTypes = {
  num: PropTypes.string.isRequired,
};

const AboutSection = () => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const timelineRef = useRef(null);
  const reduceMotion = prefersReducedMotion();
  // Observe the unclipped intro grid so angled portrait reveals never stall at opacity 0
  const introInView = useInView(introRef, { once: true, amount: 0.08 });

  const [isMobileView, setIsMobileView] = useState(false);
  const [canHoverMouse, setCanHoverMouse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 85, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 85, damping: 22 });

  const portraitMouseX = useTransform(springX, (v) => v * 5);
  const portraitMouseY = useTransform(springY, (v) => v * 4);
  const auraMouseX = useTransform(springX, (v) => v * -12);
  const auraMouseY = useTransform(springY, (v) => v * -9);

  useEffect(() => {
    const syncViewportMode = () => {
      const mobile = window.innerWidth <= 920;
      const finePointer = Boolean(
        window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
      );
      setIsMobileView(mobile);
      setCanHoverMouse(!mobile && finePointer && !prefersReducedMotion());
    };

    syncViewportMode();
    window.addEventListener("resize", syncViewportMode, { passive: true });
    return () => window.removeEventListener("resize", syncViewportMode);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle scroll-linked parallax strictly on background elements & halftone textures (portrait face stays static)
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const portraitBgParallaxY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const halftoneParallaxY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  // Scroll-linked vertical progress indicator for Three Acts timeline
  const { scrollYProgress: timelineRawProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 68%"],
  });
  const timelineProgress = useSpring(timelineRawProgress, {
    stiffness: 190,
    damping: 30,
    restDelta: 0.001,
  });

  const handleProjectSelect = (projectId) => {
    const targetId = document.getElementById(`project-${projectId}`)
      ? `project-${projectId}`
      : "projects";
    scrollToSection(targetId);
  };

  const handlePointerMove = (e) => {
    if (!canHoverMouse) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    if (!canHoverMouse) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  const desktopMotion = !reduceMotion && !isMobileView;

  return (
    <section
      ref={sectionRef}
      className={styles.about}
      id="about"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Background Parallax Japanese Watermark, Subtle Particles & Halftones */}
      <motion.div
        className={styles.parallaxWatermark}
        style={reduceMotion ? undefined : { y: bgParallaxY }}
        aria-hidden="true"
      >
        物語 // ORIGIN ARC
      </motion.div>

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

      <motion.div
        className={styles.halftoneTopRight}
        style={desktopMotion ? { y: halftoneParallaxY } : undefined}
        variants={halftoneRevealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        aria-hidden="true"
      />
      <motion.div
        className={styles.halftoneMidLeft}
        style={desktopMotion ? { y: halftoneParallaxY } : undefined}
        variants={halftoneRevealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        aria-hidden="true"
      />

      {/* Ambient interactive Living Blade centerpiece on far right (pauses off-viewport) */}
      <LivingBlade sectionRef={sectionRef} />

      <div className={styles.container}>
        {/* ================= SECTION 1 — MANGA CHARACTER INTRODUCTION ================= */}
        <div className={styles.introBlock}>
          {desktopMotion && (
            <motion.div
              className={styles.introSpeedFlash}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={
                introInView
                  ? { opacity: [0, 0.85, 0], scale: [0.96, 1.03, 1.04] }
                  : { opacity: 0 }
              }
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.28, 1],
              }}
              aria-hidden="true"
            />
          )}

          <div className={styles.speedStrikeWrap} aria-hidden="true">
            <motion.div
              className={styles.speedStrike}
              initial={{ scaleX: 0 }}
              animate={introInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          <div ref={introRef} className={styles.introGrid}>
            {/* Left Portrait Column (~40% desktop width): face image stays static, parallax only on bg aura & halftone */}
            <div className={styles.portraitParallaxWrap}>
              <motion.div
                className={styles.portraitAura}
                style={
                  reduceMotion
                    ? undefined
                    : canHoverMouse
                    ? { x: auraMouseX, y: auraMouseY }
                    : { y: portraitBgParallaxY }
                }
                aria-hidden="true"
              />
              <figure className={styles.portraitPanel}>
                <img
                  src="/IMG_9819.jpeg"
                  width="900"
                  height="1600"
                  decoding="async"
                  alt="Sonal Sai — Full Stack Software Engineer"
                  className={styles.portraitImg}
                />
                <motion.div
                  className={styles.portraitEdgeTone}
                  style={
                    desktopMotion
                      ? canHoverMouse
                        ? { x: portraitMouseX, y: portraitMouseY }
                        : { y: halftoneParallaxY }
                      : undefined
                  }
                  aria-hidden="true"
                />
                <figcaption className={styles.portraitPlate}>
                  <span className={styles.plateJp}>登場人物</span>
                  <span className={styles.plateName}>SONAL SAI</span>
                </figcaption>
              </figure>
            </div>

            {/* Right Editorial Column */}
            <div className={styles.introEditorial}>
              <motion.div
                className={styles.introMetaBar}
                variants={seqRise(0.06, 10)}
                initial="hidden"
                animate={introInView ? "visible" : "hidden"}
              >
                <span className={styles.metaFileTag}>
                  {"CHARACTER FILE 001 // SONAL SAI"}
                </span>
                <span className={styles.verticalJp} aria-hidden="true">
                  ソナル・サイ・紹介
                </span>
              </motion.div>

              <div className={styles.headlineGroup}>
                <motion.div
                  className={styles.identityRow}
                  variants={seqRise(0.13, 10)}
                  initial="hidden"
                  animate={introInView ? "visible" : "hidden"}
                >
                  <span className={styles.identityStamp}>CHAPTER 02</span>
                  <span className={styles.identitySub}>
                    FULL STACK ENGINEER
                  </span>
                </motion.div>

                {/* Heading scale-and-settle impact with brief manga frame flash behind */}
                <div className={styles.heroHeadingWrap}>
                  {!reduceMotion && (
                    <motion.span
                      className={styles.headingImpactFrame}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={
                        introInView
                          ? { opacity: [0, 0.9, 0], scale: [0.95, 1.03, 1] }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: 0.48,
                        ease: [0.22, 1, 0.36, 1],
                        delay: 0.18,
                        times: [0, 0.35, 1],
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <h2 className={styles.heroHeading} aria-label="WHO AM I?">
                    <motion.span
                      className={styles.headingWord}
                      variants={headingSettleVariants}
                      initial="hidden"
                      animate={introInView ? "visible" : "hidden"}
                      custom={0.18}
                    >
                      WHO
                    </motion.span>{" "}
                    <motion.span
                      className={`${styles.headingWord} ${styles.headingWordAccent}`}
                      variants={headingSettleVariants}
                      initial="hidden"
                      animate={introInView ? "visible" : "hidden"}
                      custom={0.28}
                    >
                      AM I?
                    </motion.span>
                  </h2>
                </div>
              </div>

              <motion.div
                className={styles.narrativeStack}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.34,
                    },
                  },
                }}
                initial="hidden"
                animate={introInView ? "visible" : "hidden"}
              >
                {profileSummary.aboutNarrative.map((paragraph) => (
                  <motion.p
                    key={paragraph.slice(0, 24)}
                    className={styles.narrativeLine}
                    variants={staggerLineVariants}
                  >
                    {renderHighlightedText(paragraph)}
                  </motion.p>
                ))}
                <motion.p
                  className={styles.narrativeMotto}
                  variants={staggerLineVariants}
                >
                  {profileSummary.aboutMotto}
                </motion.p>
              </motion.div>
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
            <span className={styles.headRule} aria-hidden="true" />
          </div>

          <dl className={styles.dossierGrid}>
            {dossierEntries.map((entry, idx) => (
              <motion.div
                key={entry.code}
                className={styles.dossierCell}
                variants={panelSlamVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                custom={idx * 0.06}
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
                      <span className={styles.cellIdBadge}>{entry.badge}</span>
                    )}
                  </div>

                  <p className={styles.cellHighlight}>{entry.highlight}</p>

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
              </motion.div>
            ))}
          </dl>

          <GitHubContributions />
        </div>

        {/* ================= SECTION 3 — ORIGIN STORY (EDITORIAL VERTICAL TIMELINE) ================= */}
        <div className={styles.originBlock}>
          <div className={styles.subSectionHead}>
            <div>
              <span className={styles.subKicker}>
                {"ORIGIN STORY // 物語の軌跡"}
              </span>
              <h3 className={styles.subTitle}>THREE ACTS OF CRAFT</h3>
            </div>
            <span className={styles.headRule} aria-hidden="true" />
          </div>

          <div ref={timelineRef} className={styles.timelineWrap}>
            {/* Thin crimson vertical timeline rail tracking scroll progress */}
            <div className={styles.timelineRail} aria-hidden="true">
              <motion.span
                className={styles.timelineProgress}
                style={
                  reduceMotion ? { scaleY: 1 } : { scaleY: timelineProgress }
                }
              />
            </div>

            <div className={styles.timelineList}>
              {storyActs.map((act, idx) => (
                <motion.article
                  key={act.num}
                  className={styles.timelineRow}
                  initial={
                    reduceMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -18 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { ...inkSpring, delay: idx * 0.07 }
                  }
                >
                  <span className={styles.timelineNode} aria-hidden="true">
                    <span className={styles.timelineDiamond} />
                  </span>

                  <div className={styles.actEditorial}>
                    <div className={styles.actEditorialTop}>
                      <span className={styles.actBigNum} aria-hidden="true">
                        {act.num}
                      </span>
                      <div className={styles.actMetaStack}>
                        <div className={styles.actBadgeRow}>
                          <span className={styles.actCodeStamp}>{act.act}</span>
                          <span className={styles.actPeriodBadge}>
                            {act.period}
                          </span>
                          <span className={styles.actJp}>{act.jp}</span>
                        </div>
                        <h4 className={styles.actHeading}>{act.title}</h4>
                        <span className={styles.actPhaseLabel}>{act.phase}</span>
                      </div>
                    </div>
                    <p className={styles.actCopy}>{act.caption}</p>
                  </div>

                  <MangaPanel
                    wipeFrom="bottom"
                    narration={`${act.act} // ${act.period}`}
                    sfx={idx === 1 ? "覚醒" : undefined}
                    variant={idx === 1 ? "night" : "paper"}
                    delay={idx * 0.08}
                    parallax={desktopMotion}
                    className={styles.actVisualPanel}
                  >
                    <div className={styles.actVisualInner}>
                      <ActIllustration num={act.num} />
                    </div>
                  </MangaPanel>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* ================= SECTION 4 — ENGINEERING ARSENAL (4 ABILITY PANELS) ================= */}
        <div className={styles.arsenalBlock}>
          <div className={styles.subSectionHead}>
            <div>
              <span className={styles.subKicker}>
                {"ENGINEERING ARSENAL // 能力システム"}
              </span>
              <h3 className={styles.subTitle}>FOUR CORE DISCIPLINES</h3>
            </div>
            <span className={styles.headRule} aria-hidden="true" />
          </div>

          <div className={styles.abilityGrid}>
            {engineeringPillars.map((pillar, idx) => (
              <motion.article
                key={pillar.num}
                className={styles.abilityPanel}
                variants={panelSlamVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                custom={idx * 0.06}
              >
                <div className={styles.abilityTop}>
                  <span className={styles.abilityNum}>{pillar.num}</span>
                  <div className={styles.abilityDiagramBox}>
                    <AbilityDiagram num={pillar.num} />
                  </div>
                </div>

                <div className={styles.abilityMeta}>
                  <span className={styles.abilityJp}>{pillar.jp}</span>
                  <span className={styles.abilitySpec}>{pillar.annotation}</span>
                </div>

                <h4 className={styles.abilityTitle}>{pillar.title}</h4>
                <p className={styles.abilityStack}>{pillar.stack}</p>

                <motion.ul
                  className={styles.abilityList}
                  variants={staggerContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  {pillar.points.map((pt) => (
                    <motion.li key={pt} variants={staggerLineVariants}>
                      {pt}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* ================= SECTION 5 — THE STORY CONTINUES ================= */}
        <motion.div
          className={styles.closingPanel}
          variants={panelSlamVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0.05}
        >
          <div className={styles.closingHalftone} aria-hidden="true" />
          <div className={styles.closingCopy}>
            <span className={styles.closingKicker}>
              {"NEXT CHAPTER // 続く — TO BE CONTINUED"}
            </span>
            <h3 className={styles.closingTitle}>
              THIS STORY IS STILL BEING WRITTEN.
            </h3>
            <p className={styles.closingText}>
              Always learning. Always building. Always exploring what&apos;s
              next.
            </p>
          </div>

          <div className={styles.closingActions}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => scrollToSection("projects")}
            >
              <span>EXPLORE MY PROJECTS</span>
              <BsArrowRight />
            </button>
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className={styles.btnSecondary}
            >
              <BsEnvelope />
              <span>LET&apos;S COLLABORATE</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
