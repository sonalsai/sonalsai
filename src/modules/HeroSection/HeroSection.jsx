import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { HiDownload } from "react-icons/hi";
import { BsArrowRight } from "react-icons/bs";
import styles from "./HeroSection.module.scss";
import ScrambleText from "../../components/ScrambleText/ScrambleText";
import { scrollToSection } from "../../utils/scrollToSection";
import { profileSummary } from "../../constants/data";
import {
  animateSvgStrokes,
  gsap,
  useEditorialScope,
} from "../../utils/editorialMotion";

const HeroSection = ({ heroReady = true, onReplayDomain }) => {
  const heroRef = useRef(null);
  const moonLayerRef = useRef(null);
  const portraitLayerRef = useRef(null);
  const katanaLayerRef = useRef(null);
  const titleRef = useRef(null);
  const brandRef = useRef(null);
  const curtainRef = useRef(null);
  const [introActive, setIntroActive] = useState(heroReady);

  useEffect(() => {
    setIntroActive(heroReady);
  }, [heroReady]);

  // Master GSAP entrance timeline + scroll-scrubbed handoff into About
  useEditorialScope(
    heroRef,
    ({ conditions, scope }) => {
      if (!heroReady) return undefined;

      const { desktop, tablet, mobile, reduced } = conditions;
      const moonEl = moonLayerRef.current;
      const portraitEl = portraitLayerRef.current;
      const katanaEl = katanaLayerRef.current;
      const titleEl = titleRef.current;
      const brandEl = brandRef.current;
      const curtainEl = curtainRef.current;

      if (reduced) {
        gsap.set(
          scope.querySelectorAll(
            "[data-hero-anim], [data-hero-word], [data-hero-clip]"
          ),
          { clearProps: "all", opacity: 1 }
        );
        return undefined;
      }

      // 1. Coordinated editorial entrance timeline (syncs tightly into Domain dissolve)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (moonEl) {
        tl.fromTo(
          moonEl,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.62, force3D: true },
          0
        );
      }

      if (katanaEl) {
        tl.fromTo(
          katanaEl,
          { opacity: 0, y: 56, rotate: -21 },
          { opacity: 0.16, y: 0, rotate: -14, duration: 0.72, ease: "power4.out", force3D: true },
          0.04
        );
      }

      const portraitReveal = scope.querySelector("[data-hero-portrait-clip]");
      if (portraitReveal) {
        tl.fromTo(
          portraitReveal,
          { opacity: 1, clipPath: "polygon(140% 0%, 170% 0%, 170% 100%, 110% 100%)" },
          {
            opacity: 1,
            clipPath: "polygon(-40% 0%, 170% 0%, 170% 100%, -80% 100%)",
            duration: 0.75,
            ease: "power3.inOut",
          },
          0.08
        );
      }

      const words = scope.querySelectorAll("[data-hero-word]");
      if (words.length) {
        tl.fromTo(
          words,
          { opacity: 1, yPercent: 112 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.56,
            stagger: 0.09,
            ease: "power4.out",
            force3D: true,
          },
          0.18
        );
      }

      if (titleEl) {
        tl.fromTo(
          titleEl,
          { textShadow: "0px 0px 0px #E51E2A" },
          { textShadow: "6px 6px 0px #E51E2A", duration: 0.28 },
          0.52
        );
      }

      const topNotes = scope.querySelectorAll("[data-hero-note]");
      if (topNotes.length) {
        tl.fromTo(
          topNotes,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.06 },
          0.32
        );
      }

      const crosshairPaths = scope.querySelectorAll("[data-hero-stroke] path, [data-hero-stroke] circle");
      if (crosshairPaths.length) {
        tl.add(animateSvgStrokes(crosshairPaths, { duration: 0.52, stagger: 0.05 }), 0.36);
      }

      const infoEls = scope.querySelectorAll("[data-hero-info]");
      if (infoEls.length) {
        tl.fromTo(
          infoEls,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.06 },
          0.42
        );
      }

      if (brandEl) {
        tl.fromTo(
          brandEl,
          { opacity: 0, scale: 1.3, rotate: -19 },
          { opacity: 1, scale: 1, rotate: -11, duration: 0.46, ease: "back.out(1.5)" },
          0.4
        );
      }

      const tickerEl = scope.querySelector("[data-hero-ticker]");
      if (tickerEl) {
        tl.fromTo(
          tickerEl,
          { opacity: 1, yPercent: 100 },
          { opacity: 1, yPercent: 0, duration: 0.44, ease: "power3.out" },
          0.46
        );
      }

      // 2. Scroll-driven depth exit transition into About
      if (!mobile) {
        const intensity = desktop ? 1 : tablet ? 0.52 : 0;
        if (intensity > 0) {
          const exitTl = gsap.timeline({
            scrollTrigger: {
              trigger: scope,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
            },
          });

          if (moonEl) {
            exitTl.to(moonEl, { y: 72 * intensity, scale: 1.07, ease: "none" }, 0);
          }
          if (katanaEl) {
            exitTl.to(
              katanaEl,
              { y: -96 * intensity, rotate: -9, opacity: 0.06, ease: "none" },
              0
            );
          }
          if (portraitEl) {
            exitTl.to(portraitEl, { y: 42 * intensity, scale: 1.035, ease: "none" }, 0);
          }
          if (titleEl) {
            exitTl.to(titleEl, { y: -54 * intensity, opacity: 0.3, ease: "none" }, 0);
          }
          if (curtainEl) {
            exitTl.to(curtainEl, { opacity: 0.72, ease: "none" }, 0.2);
          }
        }
      }

      // 3. Multi-layer desktop pointer parallax via quickTo
      if (desktop && window.matchMedia("(pointer: fine)").matches) {
        const targets = [
          { el: moonEl, f: 14 },
          { el: portraitEl, f: 22 },
          { el: katanaEl, f: -18 },
          { el: titleEl, f: -12 },
          { el: brandEl, f: 10 },
        ]
          .filter((item) => item.el)
          .map((item) => ({
            factor: item.f,
            xTo: gsap.quickTo(item.el, "x", { duration: 0.55, ease: "power3.out" }),
            yTo: gsap.quickTo(item.el, "y", { duration: 0.55, ease: "power3.out" }),
          }));

        const onPointerMove = (e) => {
          const r = scope.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          targets.forEach((t) => {
            t.xTo(nx * t.factor);
            t.yTo(ny * (t.factor * 0.65));
          });
        };

        const onPointerLeave = () => {
          targets.forEach((t) => {
            t.xTo(0);
            t.yTo(0);
          });
        };

        scope.addEventListener("pointermove", onPointerMove, { passive: true });
        scope.addEventListener("pointerleave", onPointerLeave, { passive: true });

        return () => {
          scope.removeEventListener("pointermove", onPointerMove);
          scope.removeEventListener("pointerleave", onPointerLeave);
        };
      }

      return undefined;
    },
    [heroReady]
  );

  return (
    <section
      ref={heroRef}
      className={`${styles.hero} ${!heroReady ? styles.heroPending : ""}`}
      id="hero"
    >
      {/* Layer 1: paper, rays, halftone */}
      <div className={styles.halftoneTopLeft} aria-hidden="true" />
      <div className={styles.halftoneBottomRight} aria-hidden="true" />
      <div className={styles.speedLines} aria-hidden="true" />

      {/* Layered Dragon-Slayer / Sword ink illustration flank */}
      <div ref={katanaLayerRef} className={styles.katanaLayer} aria-hidden="true">
        <img
          src="/hero-katana.png"
          width="854"
          height="1842"
          decoding="async"
          alt=""
          className={styles.katanaImg}
        />
      </div>

      {/* Layers 2-3: blood moon + portrait, aligned to the photo's face centre. */}
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.portraitLayer}>
          <div ref={moonLayerRef} className={styles.moonMotionWrap}>
            <div className={styles.moonGlow} />
            <div className={styles.bloodMoon}>
              <div className={styles.moonSurface}>
                <svg className={styles.moonSigil} viewBox="0 0 1000 1000" aria-hidden="true">
                  <g className={styles.outerRing}>
                    <circle cx="500" cy="500" r="442" />
                    <circle className={styles.ringFine} cx="500" cy="500" r="408" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                      <g key={`outer-${angle}`} transform={`rotate(${angle} 500 500)`}>
                        <path
                          className={styles.tomoe}
                          d="M500 64 C548 60 574 84 574 117 C574 149 552 169 526 162 C502 156 497 131 517 116 C537 101 530 81 500 64Z"
                        />
                      </g>
                    ))}
                  </g>
                  <g className={styles.middleRing}>
                    <circle cx="500" cy="500" r="330" />
                    <circle className={styles.ringFine} cx="500" cy="500" r="300" />
                    {[0, 60, 120, 180, 240, 300].map((angle) => (
                      <g key={`middle-${angle}`} transform={`rotate(${angle} 500 500)`}>
                        <path
                          className={styles.tomoe}
                          d="M500 208 C535 205 554 222 554 246 C554 269 537 283 518 278 C500 273 496 256 511 245 C526 234 521 218 500 208Z"
                        />
                      </g>
                    ))}
                  </g>
                  <g className={styles.innerRing}>
                    <circle cx="500" cy="500" r="205" />
                    <circle className={styles.ringFine} cx="500" cy="500" r="181" />
                    {[45, 135, 225, 315].map((angle) => (
                      <g key={`inner-${angle}`} transform={`rotate(${angle} 500 500)`}>
                        <path
                          className={styles.tomoe}
                          d="M500 348 C525 346 539 359 539 377 C539 394 526 405 512 401 C498 397 495 379 507 372 C518 365 516 354 500 348Z"
                        />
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
            </div>
          </div>
        </div>

        <div className={styles.portraitLayer}>
          <div ref={portraitLayerRef} className={styles.moonMotionWrap}>
            <div className={styles.portraitReveal} data-hero-portrait-clip>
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
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {/* Top row: chapter ID block (left) + tagline (right) */}
        <div className={styles.topRow}>
          <div className={styles.idBlock} data-hero-note>
            <span className={styles.jpTag} aria-hidden="true">
              ソナル
            </span>
            <div className={styles.idStack}>
              <span className={styles.vol}>VOL. 01</span>
              <span className={styles.chapter}>CHAPTER 001</span>
              <span className={styles.roleTag}>FULL STACK ENGINEER</span>
            </div>
          </div>

          <div className={styles.tagline} data-hero-note>
            <p>
              BUILDING DIGITAL WORLDS,
              <br />
              ONE LINE AT A TIME
            </p>
            <span className={styles.taglineRule} aria-hidden="true">
              <span>✦</span>
              <span>✦</span>
            </span>
          </div>
        </div>

        <div className={styles.markerRow} data-hero-note>
          <svg
            className={styles.crosshair}
            viewBox="0 0 400 24"
            aria-hidden="true"
            data-hero-stroke
          >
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
        </div>

        {/* Layer 4: giant name, split around the face */}
        <h1 ref={titleRef} className={styles.title} aria-label="Sonal Sai">
          {["SONAL", "SAI"].map((word) => (
            <span key={word} className={styles.titleMask} aria-hidden="true">
              <span
                data-hero-word
                className={`${styles.titleWord} ${styles[`word${word}`]}`}
              >
                {introActive ? (
                  <ScrambleText text={word} speed={28} scrambleOnHover />
                ) : (
                  word
                )}
              </span>
            </span>
          ))}
        </h1>

        {/* Layer 6: intro + CTAs */}
        <div className={styles.info}>
          <p className={styles.infoHead} data-hero-info>
            I DESIGN &amp; BUILD DIGITAL EXPERIENCES
          </p>
          <p className={styles.infoSub} data-hero-info>
            Frontend-focused engineer crafting thoughtful interfaces and real-time experiences.
          </p>
          <div className={styles.actions} data-hero-info>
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
          </div>
        </div>
      </div>

      {/* Bottom-right ink Brand mark */}
      <div ref={brandRef} className={styles.brandMark} aria-hidden="true">
        <div
          className={`${styles.brandMotion} ${
            introActive ? styles.brandLive : ""
          }`}
        >
          <span className={styles.brandAura} />
          <img
            src="/hero-brand.png"
            width="417"
            height="931"
            decoding="async"
            alt=""
            className={styles.brandImg}
          />
        </div>
      </div>

      {/* Bottom technology ticker */}
      <div className={styles.tickerBand} aria-hidden="true" data-hero-ticker>
        <span className={styles.tickerStar}>✦</span>
        <div className={styles.tickerViewport}>
          <div
            className={`${styles.tickerTrack} ${
              introActive ? styles.tickerLive : ""
            }`}
          >
            {[...profileSummary.tickerItems, ...profileSummary.tickerItems].map(
              (item, i) => (
                <span key={`${item}-${i}`} className={styles.tickerItem}>
                  {item}
                  <span className={styles.tickerSep}>/</span>
                </span>
              )
            )}
          </div>
        </div>
        <span className={styles.tickerSlashes} />
      </div>

      {/* Subtle scroll-driven transition veil bridging Hero paper into About obsidian */}
      <div ref={curtainRef} className={styles.scrollCurtain} aria-hidden="true" />
    </section>
  );
};

HeroSection.propTypes = {
  heroReady: PropTypes.bool,
  onReplayDomain: PropTypes.func,
};

export default HeroSection;
