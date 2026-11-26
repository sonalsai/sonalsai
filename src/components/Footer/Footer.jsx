import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import LiquidLogo from "../LiquidLogo/LiquidLogo";
import { scrollToSection } from "../../utils/scrollToSection";
import styles from "./Footer.module.scss";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionJump = (id) => {
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.halftoneStrip} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.brandCol}>
          <div className={styles.brandHeader}>
            <LiquidLogo size={52} />
            <div>
              <p className={styles.brandJp}>ソナル・サイ // END OF VOLUME</p>
              <h2 className={styles.brandName}>SONAL SAI</h2>
            </div>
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
              02 // Origin
            </button>
            <button type="button" onClick={() => handleSectionJump("skills")}>
              03 // Arsenal
            </button>
            <button type="button" onClick={() => handleSectionJump("projects")}>
              04 // Chapters
            </button>
            <Link to="/about">05 // Full Story Arc</Link>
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
              <FaGithub />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/sonalsai"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="LinkedIn"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:sonalsai777@gmail.com"
              className={`${styles.socialBtn} ${styles.crimson}`}
              aria-label="Email Sonal Sai"
            >
              <FaEnvelope />
              <span>Email</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}SonalSai_Full_Stack_Developer_Resume.pdf`}
              download="SonalSai_Full_Stack_Developer_Resume.pdf"
              className={styles.socialBtn}
            >
              <HiDownload />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.colophon}>
        <div className={styles.container}>
          <span>THRISSUR, KERALA // AOT TECHNOLOGIES</span>
          <span>VOL. 2026 — CRAFTED WITH REACT 19, MOTION &amp; ANIME.JS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
