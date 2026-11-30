import { useRef } from "react";
import PropTypes from "prop-types";
import { BsArrowRight, BsEnvelope } from "react-icons/bs";
import { AUTHOR_EMAIL, careerTimeline, storyActs } from "../../constants/data";
import { scrollToSection } from "../../utils/scrollToSection";
import {
  animateSvgStrokes,
  clipMaskWipe,
  gsap,
  revealMaskedText,
  useEditorialScope,
} from "../../utils/editorialMotion";
import styles from "./Experience.module.scss";

const ActIllustration = ({ num }) => {
  switch (num) {
    case "01":
      return (
        <svg className={styles.actDiagram} viewBox="0 0 220 110" fill="none" aria-hidden="true">
          <g data-act-layer>
            <circle data-act-draw cx="36" cy="55" r="12" stroke="currentColor" strokeWidth="2.4" />
            <circle data-act-draw cx="110" cy="28" r="10" stroke="#E51E2A" strokeWidth="2.4" />
            <circle data-act-draw cx="110" cy="82" r="10" stroke="currentColor" strokeWidth="2.4" />
            <rect data-act-draw x="164" y="42" width="32" height="26" stroke="currentColor" strokeWidth="2.4" />
          </g>
          <path data-act-draw d="M48 51 L100 30 M48 59 L100 80 M120 28 L164 49 M120 82 L164 61" stroke="currentColor" strokeWidth="2" />
          <path d="M16 96 H204" stroke="#E51E2A" strokeWidth="1.6" strokeDasharray="5 5" />
        </svg>
      );
    case "02":
      return (
        <svg className={styles.actDiagram} viewBox="0 0 220 110" fill="none" aria-hidden="true">
          <g data-act-layer>
            <rect data-act-draw x="18" y="20" width="54" height="70" stroke="currentColor" strokeWidth="2.2" />
            <rect data-act-draw x="84" y="20" width="54" height="70" stroke="#E51E2A" strokeWidth="2.4" />
            <rect data-act-draw x="150" y="20" width="52" height="70" stroke="currentColor" strokeWidth="2.2" />
          </g>
          <path data-act-draw d="M72 40 H84 M138 40 H150 M72 70 H84 M138 70 H150" stroke="#E51E2A" strokeWidth="2.6" />
          <path data-act-draw d="M28 38 H62 M28 54 H54 M94 38 H128 M94 54 H122 M160 38 H192" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg className={styles.actDiagram} viewBox="0 0 220 110" fill="none" aria-hidden="true">
          <g data-act-layer>
            <rect data-act-draw x="14" y="18" width="102" height="74" stroke="currentColor" strokeWidth="2.4" />
            <line data-act-draw x1="14" y1="36" x2="116" y2="36" stroke="currentColor" strokeWidth="1.8" />
            <path
              data-act-draw
              d="M30 52 L44 62 L30 72 M52 72 H82"
              stroke="#E51E2A"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect data-act-draw x="128" y="18" width="78" height="32" stroke="currentColor" strokeWidth="2.2" />
            <rect data-act-draw x="128" y="60" width="35" height="32" stroke="#E51E2A" strokeWidth="2.2" />
            <rect data-act-draw x="171" y="60" width="35" height="32" stroke="currentColor" strokeWidth="2.2" />
          </g>
        </svg>
      );
  }
};

ActIllustration.propTypes = {
  num: PropTypes.string.isRequired,
};

const Experience = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const railFillRef = useRef(null);

  // Career chronicle mapping matching Three Acts progression
  const milestoneDetails = [
    careerTimeline[1], // 2021 - 2024 MTI Diploma
    careerTimeline[0], // Jun 2024 - Present AOT Technologies
    null, // Ongoing Indie Lab
  ];

  useEditorialScope(sectionRef, ({ conditions, scope }) => {
    const { reduced } = conditions;

    if (reduced) {
      gsap.set(
        scope.querySelectorAll(
          "[data-exp-head], [data-exp-rule], [data-exp-row], [data-exp-panel], [data-exp-closing]"
        ),
        { clearProps: "all", opacity: 1 }
      );
      if (railFillRef.current) {
        gsap.set(railFillRef.current, { scaleY: 1 });
      }
      return undefined;
    }

    const headTitle = scope.querySelector("[data-exp-head]");
    if (headTitle) {
      revealMaskedText(headTitle, { trigger: headTitle, start: "top 86%", duration: 0.72 });
    }

    const headRule = scope.querySelector("[data-exp-rule]");
    if (headRule) {
      gsap.fromTo(
        headRule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.62,
          ease: "power3.out",
          scrollTrigger: { trigger: headRule, start: "top 86%", once: true },
        }
      );
    }

    // Scrubbed continuous crimson spine line across career stages
    if (railFillRef.current && timelineRef.current) {
      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.55,
          },
        }
      );
    }

    // Progressive milestone row reveals + node glow + SVG stroke draws
    const rows = gsap.utils.toArray(scope.querySelectorAll("[data-exp-row]"));
    rows.forEach((row) => {
      const nodeEl = row.querySelector("[data-exp-node]");
      const panelEl = row.querySelector("[data-exp-panel]");
      const strokes = row.querySelectorAll("[data-act-draw]");

      gsap.fromTo(
        row,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
            onEnter: () => nodeEl?.setAttribute("data-active", "true"),
          },
        }
      );

      if (panelEl) {
        clipMaskWipe(panelEl, {
          direction: "right",
          trigger: row,
          start: "top 82%",
          duration: 0.78,
          delay: 0.1,
        });
      }

      if (strokes.length) {
        animateSvgStrokes(strokes, {
          trigger: row,
          start: "top 80%",
          duration: 0.88,
          stagger: 0.05,
        });
      }
    });

    const closingEl = scope.querySelector("[data-exp-closing]");
    if (closingEl) {
      gsap.fromTo(
        closingEl,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: closingEl, start: "top 86%", once: true },
        }
      );
    }

    return undefined;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={styles.experience}
      aria-labelledby="experience-heading"
    >
      <div className={styles.halftoneGrid} aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <span className={styles.kicker}>
              {"EXPERIENCE & ORIGIN // 経歴年表"}
            </span>
            <h2 id="experience-heading" className={styles.title}>
              <span className={styles.titleMask}>
                <span data-exp-head className={styles.titleInner}>
                  THREE ACTS OF CRAFT
                </span>
              </span>
            </h2>
            <p className={styles.subtitle}>
              FROM FOUNDATIONAL SYSTEMS EDUCATION TO PRODUCTION ENGINEERING &amp; INDEPENDENT LABS
            </p>
          </div>
          <span
            className={styles.headRule}
            data-exp-rule
            aria-hidden="true"
            style={{ transformOrigin: "left center" }}
          />
        </header>

        <div ref={timelineRef} className={styles.timelineWrap}>
          {/* Continuous crimson scrubbed vertical progress rail */}
          <div className={styles.timelineRail} aria-hidden="true">
            <span ref={railFillRef} className={styles.timelineProgress} />
          </div>

          <div className={styles.timelineList}>
            {storyActs.map((act, idx) => {
              const milestone = milestoneDetails[idx];
              return (
                <article
                  key={act.num}
                  data-exp-row
                  className={styles.timelineRow}
                >
                  <span
                    className={styles.timelineNode}
                    data-exp-node
                    aria-hidden="true"
                  >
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
                          <span className={styles.actJpLabel} lang="ja">
                            {act.jp}
                          </span>
                        </div>
                        <h3 className={styles.actTitle}>{act.title}</h3>
                        <span className={styles.actPhaseLabel}>{act.phase}</span>
                      </div>
                    </div>

                    {milestone && (
                      <div className={styles.milestoneMeta}>
                        <strong>{milestone.role}</strong>
                        <span>{milestone.org}</span>
                      </div>
                    )}

                    <p className={styles.actCopy}>
                      {milestone ? milestone.description : act.caption}
                    </p>
                    {milestone && (
                      <p className={styles.actSubNote}>{act.caption}</p>
                    )}
                  </div>

                  <div
                    className={styles.actVisualPanel}
                    data-exp-panel
                  >
                    <div className={styles.panelHeader}>
                      <span>STAGE {act.num}</span>
                      <span>
                        {idx === 0
                          ? "SYSTEMS BASE"
                          : idx === 1
                          ? "RUNTIME CRAFT"
                          : "INDIE BUILDS"}
                      </span>
                    </div>
                    <div className={styles.actVisualInner}>
                      <ActIllustration num={act.num} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Transition prompt bridging Experience to Final Contact Scene */}
        <div className={styles.closingPanel} data-exp-closing>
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
              onClick={() => scrollToSection("contact")}
            >
              <span>INITIATE TRANSMISSION</span>
              <BsArrowRight />
            </button>
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className={styles.btnSecondary}
            >
              <BsEnvelope />
              <span>EMAIL DIRECTLY</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
