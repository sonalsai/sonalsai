import { Fragment, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { engineeringPillars } from "../../constants/data";
import {
  animateSvgStrokes,
  gsap,
  revealMaskedText,
  ScrollTrigger,
  useEditorialScope,
} from "../../utils/editorialMotion";
import styles from "./Disciplines.module.scss";

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const renderDisciplinePoint = (text, terms = []) => {
  if (!terms.length) return text;
  const regex = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "g");
  return text.split(regex).map((part, idx) =>
    terms.includes(part) ? (
      <strong key={`${part}-${idx}`} className={styles.abilityTerm}>
        {part}
      </strong>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
};

/**
 * Multi-layer bespoke technical SVG composition for each of the 4 disciplines.
 * Includes distinct <g> layers for independent scroll parallax and stroke reveals.
 */
const DisciplineIllustration = ({ num, size = "large" }) => {
  const isCompact = size === "compact";
  const cls = isCompact ? styles.compactSvg : styles.stageSvg;

  switch (num) {
    case "01":
      return (
        <svg className={cls} viewBox="0 0 420 300" fill="none" aria-hidden="true">
          <g data-svg-layer="back">
            <rect x="22" y="28" width="248" height="176" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M22 68 H270 M98 68 V204 M270 118 H386" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
          </g>
          <g data-svg-layer="mid">
            <rect data-svg-draw x="38" y="44" width="216" height="146" stroke="currentColor" strokeWidth="2.2" />
            <line data-svg-draw x1="38" y1="74" x2="254" y2="74" stroke="currentColor" strokeWidth="1.6" />
            <rect data-svg-draw x="52" y="90" width="74" height="84" stroke="currentColor" strokeWidth="1.8" />
            <rect data-svg-draw x="138" y="90" width="102" height="38" stroke="#E51E2A" strokeWidth="2" />
            <rect data-svg-draw x="138" y="138" width="102" height="36" stroke="currentColor" strokeWidth="1.6" />
          </g>
          <g data-svg-layer="front">
            <path
              data-svg-draw
              d="M276 232 C308 88, 342 224, 394 56"
              stroke="#E51E2A"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="276" cy="232" r="5" fill="#F3EBDD" stroke="#E51E2A" strokeWidth="2" />
            <circle cx="394" cy="56" r="6" fill="#E51E2A" />
            <path d="M276 232 L322 104 M394 56 L346 196" stroke="#F3EBDD" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
          </g>
        </svg>
      );
    case "02":
      return (
        <svg className={cls} viewBox="0 0 420 300" fill="none" aria-hidden="true">
          <g data-svg-layer="back">
            <circle cx="210" cy="150" r="112" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="5 5" />
            <path d="M56 150 H364 M210 38 V262" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          </g>
          <g data-svg-layer="mid">
            <rect data-svg-draw x="34" y="102" width="84" height="96" stroke="currentColor" strokeWidth="2.2" />
            <rect data-svg-draw x="166" y="48" width="88" height="62" stroke="#E51E2A" strokeWidth="2.4" />
            <rect data-svg-draw x="166" y="190" width="88" height="62" stroke="currentColor" strokeWidth="2.2" />
            <rect data-svg-draw x="304" y="96" width="82" height="108" stroke="currentColor" strokeWidth="2.2" />
            <ellipse cx="345" cy="112" rx="28" ry="8" stroke="#E51E2A" strokeWidth="1.6" />
          </g>
          <g data-svg-layer="front">
            <path
              data-svg-draw
              d="M118 134 L166 79 M118 166 L166 221 M254 79 L304 134 M254 221 L304 166"
              stroke="#E51E2A"
              strokeWidth="2.4"
            />
            <path d="M166 150 H254" stroke="#F3EBDD" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="4 4" />
            <circle cx="166" cy="79" r="4" fill="#E51E2A" />
            <circle cx="254" cy="221" r="4" fill="#F3EBDD" />
            <circle cx="304" cy="150" r="5" fill="#E51E2A" />
          </g>
        </svg>
      );
    case "03":
      return (
        <svg className={cls} viewBox="0 0 420 300" fill="none" aria-hidden="true">
          <g data-svg-layer="back">
            <polygon points="210,20 328,82 328,218 210,280 92,218 92,82" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="5 4" />
          </g>
          <g data-svg-layer="mid">
            <path
              data-svg-draw
              d="M210 38 L308 76 V154 C308 212 264 252 210 272 C156 252 112 212 112 154 V76 Z"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <path
              data-svg-draw
              d="M210 66 L282 95 V152 C282 195 248 225 210 242 C172 225 138 195 138 152 V95 Z"
              stroke="#E51E2A"
              strokeWidth="1.8"
            />
          </g>
          <g data-svg-layer="front">
            <path
              data-svg-draw
              d="M166 156 L195 186 L256 122"
              stroke="#E51E2A"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path data-svg-draw d="M46 150 H92 M328 150 H374" stroke="#F3EBDD" strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="92" cy="150" r="4.5" fill="#E51E2A" />
            <circle cx="328" cy="150" r="4.5" fill="#E51E2A" />
          </g>
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 420 300" fill="none" aria-hidden="true">
          <g data-svg-layer="back">
            <rect x="44" y="34" width="332" height="232" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 4" />
          </g>
          <g data-svg-layer="mid">
            <rect data-svg-draw x="64" y="42" width="122" height="216" rx="10" stroke="currentColor" strokeWidth="2.4" />
            <line data-svg-draw x1="106" y1="58" x2="144" y2="58" stroke="#E51E2A" strokeWidth="2.2" />
            <rect data-svg-draw x="80" y="78" width="90" height="54" stroke="#E51E2A" strokeWidth="2" />
            <line data-svg-draw x1="80" y1="152" x2="170" y2="152" stroke="currentColor" strokeWidth="1.8" />
            <line data-svg-draw x1="80" y1="172" x2="150" y2="172" stroke="currentColor" strokeWidth="1.8" />
            <rect data-svg-draw x="218" y="74" width="144" height="156" stroke="currentColor" strokeWidth="2.2" />
          </g>
          <g data-svg-layer="front">
            <path data-svg-draw d="M236 112 H344 M236 138 H326 M236 164 H304" stroke="#E51E2A" strokeWidth="2.2" />
            <path data-svg-draw d="M186 150 H218" stroke="#E51E2A" strokeWidth="2.4" />
            <circle cx="290" cy="202" r="14" stroke="#F3EBDD" strokeWidth="1.8" />
            <path data-svg-draw d="M284 202 L288 206 L297 197" stroke="#E51E2A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
  }
};

DisciplineIllustration.propTypes = {
  num: PropTypes.string.isRequired,
  size: PropTypes.oneOf(["large", "compact"]),
};

const Disciplines = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = engineeringPillars[activeIndex] || engineeringPillars[0];

  // Trigger SVG stroke draw whenever the desktop pinned active discipline switches
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (!window.matchMedia("(min-width: 1025px)").matches) return undefined;

    const strokes = stageEl.querySelectorAll("[data-svg-draw]");
    const layers = stageEl.querySelectorAll("[data-svg-layer]");

    const ctx = gsap.context(() => {
      animateSvgStrokes(strokes, { duration: 0.72, stagger: 0.05 });
      if (layers.length) {
        gsap.fromTo(
          layers,
          { opacity: 0.25, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    }, stageEl);

    return () => ctx.revert();
  }, [activeIndex]);

  // Master GSAP ScrollTrigger setup across Desktop pinned story, Tablet 2x2, and Mobile vertical scroll
  useEditorialScope(sectionRef, ({ conditions, scope }) => {
    const { desktop, reduced } = conditions;

    if (reduced) {
      gsap.set(
        scope.querySelectorAll(
          "[data-disc-rule], [data-disc-heading], [data-disc-card], [data-svg-draw]"
        ),
        { clearProps: "all", opacity: 1 }
      );
      return undefined;
    }

    // Header reveal + crimson horizontal divider draw
    const rule = scope.querySelector("[data-disc-rule]");
    if (rule) {
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: rule, start: "top 86%", once: true },
        }
      );
    }

    const headTitle = scope.querySelector("[data-disc-heading]");
    if (headTitle) {
      revealMaskedText(headTitle, { trigger: headTitle, start: "top 86%", duration: 0.68 });
    }

    const cards = gsap.utils.toArray(scope.querySelectorAll("[data-disc-card]"));

    if (desktop && stageRef.current && trackRef.current) {
      // Desktop Pinned Storytelling Stage (pinSpacing: false prevents container height collisions)
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top 108px",
        end: "bottom 82%",
        pin: stageRef.current,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 68%",
          end: "bottom 35%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        gsap.fromTo(
          card,
          { opacity: 0.36, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    } else {
      // Tablet & Mobile natural vertical scroll with scroll-triggered SVG stroke draws
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            delay: desktop ? 0 : (idx % 2) * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );

        const cardStrokes = card.querySelectorAll("[data-svg-draw]");
        if (cardStrokes.length) {
          animateSvgStrokes(cardStrokes, {
            trigger: card,
            start: "top 80%",
            duration: 0.85,
            stagger: 0.06,
          });
        }
      });
    }

    return undefined;
  }, []);

  const handleJumpDiscipline = (idx) => {
    setActiveIndex(idx);
    const el = trackRef.current?.querySelector(`[data-disc-index="${idx}"]`);
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="disciplines"
      className={styles.disciplines}
      aria-labelledby="disciplines-heading"
    >
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <span className={styles.kicker}>
              {"ENGINEERING ARSENAL // 能力システム"}
            </span>
            <h2 id="disciplines-heading" className={styles.title}>
              <span className={styles.titleMask}>
                <span data-disc-heading className={styles.titleInner}>
                  FOUR CORE DISCIPLINES
                </span>
              </span>
            </h2>
            <p className={styles.subtitle}>
              THE ENGINEERING DOMAINS BEHIND MY BUILDS
            </p>
          </div>
          <span
            className={styles.headRule}
            data-disc-rule
            aria-hidden="true"
            style={{ transformOrigin: "left center" }}
          />
        </header>

        <div className={styles.storyLayout}>
          {/* Desktop Pinned Visual Blueprint Stage */}
          <aside ref={stageRef} className={styles.pinnedStage} aria-label="Active discipline blueprint">
            <div className={styles.blueprintCard}>
              <div className={styles.blueprintTop}>
                <span className={styles.blueprintNum}>{activePillar.num}</span>
                <div className={styles.blueprintLabels}>
                  <span className={styles.blueprintJp} lang="ja">
                    {activePillar.jp}
                  </span>
                  <span className={styles.blueprintSpec}>
                    {activePillar.annotation}
                  </span>
                </div>
              </div>

              <div className={styles.svgCanvas}>
                <DisciplineIllustration key={activePillar.num} num={activePillar.num} />
              </div>

              <div className={styles.blueprintBottom}>
                <h3 className={styles.blueprintTitle}>{activePillar.title}</h3>
                <div className={styles.stepSelector} role="tablist" aria-label="Discipline step index">
                  {engineeringPillars.map((item, idx) => (
                    <button
                      key={item.num}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      className={`${styles.stepDot} ${
                        idx === activeIndex ? styles.stepDotActive : ""
                      }`}
                      onClick={() => handleJumpDiscipline(idx)}
                    >
                      <span>{item.num}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Editorial Discipline Cards Column (1-col story on Desktop, 2x2 grid on Tablet, 1-col on Mobile) */}
          <div ref={trackRef} className={styles.abilityGrid}>
            {engineeringPillars.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={pillar.num}
                  data-disc-card
                  data-disc-index={idx}
                  className={`${styles.abilityPanel} ${
                    isActive ? styles.panelFocused : ""
                  }`}
                >
                  <div className={styles.abilityTop}>
                    <span className={styles.abilityNum}>{pillar.num}</span>
                    <div className={styles.abilityDiagramBox}>
                      <DisciplineIllustration num={pillar.num} size="compact" />
                    </div>
                  </div>

                  <div className={styles.abilityMeta}>
                    <span className={styles.abilityJp} lang="ja">
                      {pillar.jp}
                    </span>
                    <span className={styles.abilitySpec}>{pillar.annotation}</span>
                  </div>

                  <div className={styles.abilityHeaderGroup}>
                    <h3 className={styles.abilityTitle}>{pillar.title}</h3>
                    <p className={styles.abilityStack} aria-label="Core stack">
                      {pillar.stack.map((tech, tIdx) => (
                        <Fragment key={tech}>
                          <span className={styles.abilityTechToken}>{tech}</span>
                          {tIdx < pillar.stack.length - 1 && (
                            <span className={styles.abilityTechSep} aria-hidden="true">
                              {"•"}
                            </span>
                          )}
                        </Fragment>
                      ))}
                    </p>
                  </div>

                  <ul className={styles.abilityList}>
                    {pillar.points.map((pt) => (
                      <li key={pt}>{renderDisciplinePoint(pt, pillar.highlights)}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disciplines;
