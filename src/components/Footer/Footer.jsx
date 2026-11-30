import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { BsArrowUpRight } from "react-icons/bs";
import { AUTHOR_EMAIL } from "../../constants/data";
import { scrollToSection } from "../../utils/scrollToSection";
import {
  animateSvgStrokes,
  gsap,
  revealMaskedText,
  useEditorialScope,
} from "../../utils/editorialMotion";
import styles from "./Footer.module.scss";

const Footer = () => {
  const footerRef = useRef(null);
  const sealRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionJump = (id) => {
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  useEditorialScope(footerRef, ({ conditions, scope }) => {
    const { desktop, reduced } = conditions;

    if (reduced) {
      gsap.set(
        scope.querySelectorAll("[data-contact-word], [data-contact-fade], [data-seal-draw]"),
        { clearProps: "all", opacity: 1 }
      );
      return undefined;
    }

    const words = scope.querySelectorAll("[data-contact-word]");
    if (words.length) {
      revealMaskedText(words, {
        trigger: scope,
        start: "top 82%",
        stagger: 0.08,
        duration: 0.72,
      });
    }

    const fadeItems = scope.querySelectorAll("[data-contact-fade]");
    if (fadeItems.length) {
      gsap.fromTo(
        fadeItems,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.56,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: scope, start: "top 80%", once: true },
        }
      );
    }

    const sealStrokes = scope.querySelectorAll("[data-seal-draw]");
    if (sealStrokes.length) {
      animateSvgStrokes(sealStrokes, {
        trigger: scope,
        start: "top 84%",
        duration: 0.72,
        stagger: 0.04,
      });
    }

    // Subtle interactive cursor tracking on editorial Contact emblem
    const sealEl = sealRef.current;
    if (desktop && sealEl && window.matchMedia("(pointer: fine)").matches) {
      const innerGroup = sealEl.querySelector("[data-seal-inner]");
      const outerGroup = sealEl.querySelector("[data-seal-outer]");
      const outerRot = outerGroup
        ? gsap.quickTo(outerGroup, "rotation", { duration: 0.7, ease: "power3.out" })
        : null;
      const innerX = innerGroup
        ? gsap.quickTo(innerGroup, "x", { duration: 0.45, ease: "power3.out" })
        : null;
      const innerY = innerGroup
        ? gsap.quickTo(innerGroup, "y", { duration: 0.45, ease: "power3.out" })
        : null;

      const onMove = (e) => {
        const rect = scope.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        outerRot?.(nx * 22);
        innerX?.(nx * 14);
        innerY?.(ny * 10);
      };
      const onLeave = () => {
        outerRot?.(0);
        innerX?.(0);
        innerY?.(0);
      };

      scope.addEventListener("pointermove", onMove, { passive: true });
      scope.addEventListener("pointerleave", onLeave, { passive: true });
      return () => {
        scope.removeEventListener("pointermove", onMove);
        scope.removeEventListener("pointerleave", onLeave);
      };
    }

    return undefined;
  }, []);

  return (
    <footer ref={footerRef} id="contact" className={styles.footer}>
      <div className={styles.halftoneStrip} aria-hidden="true" />

      {/* Final Editorial Contact Scene */}
      <div className={styles.finaleContainer}>
        <div className={styles.finaleGrid}>
          <div className={styles.finaleCopy}>
            <span className={styles.finaleKicker} data-contact-fade lang="ja">
              {"FINAL CHAPTER // 連絡窓口 — OPEN TRANSMISSION"}
            </span>

            <h2 className={styles.finaleTitle} aria-label="Let's build something unforgettable.">
              {["LET'S BUILD", "SOMETHING", "UNFORGETTABLE."].map((line, idx) => (
                <span key={line} className={styles.finaleMask}>
                  <span
                    data-contact-word
                    className={`${styles.finaleWord} ${
                      idx === 2 ? styles.finaleAccent : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <p className={styles.finaleSub} data-contact-fade>
              Available for senior-level full-stack product engineering, resilient real-time
              systems, and thoughtful frontend collaborations.
            </p>

            <div className={styles.primaryActions} data-contact-fade>
              <a
                href={`mailto:${AUTHOR_EMAIL}`}
                className={styles.primaryEmailBtn}
                aria-label="Send direct email to Sonal Sai"
              >
                <FaEnvelope aria-hidden="true" />
                <span>{AUTHOR_EMAIL}</span>
                <BsArrowUpRight aria-hidden="true" />
              </a>

              <a
                href={`${import.meta.env.BASE_URL}SonalSai_Full_Stack_Developer_Resume.pdf`}
                download="SonalSai_Full_Stack_Developer_Resume.pdf"
                className={styles.resumeBtn}
              >
                <HiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Interactive SVG Editorial Emblem */}
          <div
            ref={sealRef}
            className={styles.emblemStage}
            data-cursor="blade"
            aria-hidden="true"
          >
            <svg className={styles.emblemSvg} viewBox="0 0 280 280" fill="none">
              <g data-seal-outer style={{ transformOrigin: "140px 140px" }}>
                <circle
                  cx="140"
                  cy="140"
                  r="118"
                  stroke="rgba(243, 235, 221, 0.28)"
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                />
                <circle
                  data-seal-draw
                  cx="140"
                  cy="140"
                  r="96"
                  stroke="#E51E2A"
                  strokeWidth="2"
                />
                <polygon
                  data-seal-draw
                  points="140,18 246,79 246,201 140,262 34,201 34,79"
                  stroke="rgba(243, 235, 221, 0.35)"
                  strokeWidth="1.2"
                />
              </g>
              <g data-seal-inner>
                <line data-seal-draw x1="140" y1="36" x2="140" y2="244" stroke="rgba(243, 235, 221, 0.38)" strokeWidth="1.2" />
                <line data-seal-draw x1="36" y1="140" x2="244" y2="140" stroke="rgba(243, 235, 221, 0.38)" strokeWidth="1.2" />
                <polygon
                  data-seal-draw
                  points="140,76 196,140 140,204 84,140"
                  stroke="#F3EBDD"
                  strokeWidth="2.2"
                />
                <circle data-seal-draw cx="140" cy="140" r="22" stroke="#E51E2A" strokeWidth="2.6" />
                <circle cx="140" cy="140" r="5" fill="#E51E2A" />
              </g>
            </svg>
            <span className={styles.emblemCaption}>SIGIL // FINAL ACT</span>
          </div>
        </div>
      </div>

      {/* Directory & Social Links */}
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <div className={styles.brandHeader}>
            <p className={styles.brandJp} lang="ja">ソナル・サイ // END OF VOLUME</p>
            <h3 className={styles.brandName}>SONAL SAI</h3>
          </div>
          <p className={styles.tagline}>
            Full-Stack Software Engineer building scalable React 19, Python,
            real-time web systems, and resilient DevSecOps architectures.
          </p>
        </div>

        <div className={styles.navCol}>
          <span className={styles.colLabel}>CHAPTER INDEX</span>
          <div className={styles.links}>
            <button type="button" onClick={() => handleSectionJump("hero")}>
              01 // Intro
            </button>
            <button type="button" onClick={() => handleSectionJump("about")}>
              02 // About
            </button>
            <button type="button" onClick={() => handleSectionJump("disciplines")}>
              03 // Disciplines
            </button>
            <button type="button" onClick={() => handleSectionJump("projects")}>
              04 // Projects
            </button>
            <button type="button" onClick={() => handleSectionJump("experience")}>
              05 // Experience
            </button>
          </div>
        </div>

        <div className={styles.connectCol}>
          <span className={styles.colLabel}>TRANSMISSION LINKS</span>
          <div className={styles.socialRow}>
            <a
              href="https://github.com/sonalsai"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="GitHub"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/sonalsai"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="LinkedIn"
            >
              <FaLinkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className={`${styles.socialBtn} ${styles.crimson}`}
              aria-label="Email Sonal Sai"
            >
              <FaEnvelope aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.colophon}>
        <div className={styles.container}>
          <span>THRISSUR, KERALA // AOT TECHNOLOGIES</span>
          <span>VOL. 2026 — CRAFTED WITH REACT 19, GSAP &amp; MOTION</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
