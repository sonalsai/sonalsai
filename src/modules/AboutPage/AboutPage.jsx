import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";
import Navbar from "../Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import MangaChapterSpine from "../../components/MangaChapterSpine/MangaChapterSpine";
import MangaPanel from "../../components/MangaPanel/MangaPanel";
import {
  engineeringPillars,
  careerTimeline,
  profileSummary,
} from "../../constants/data";
import styles from "./AboutPage.module.scss";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { inkSpring, viewportOnce } from "../../utils/mangaMotion";

const PILLAR_WIPES = ["left", "right", "left", "right"];

const AboutPage = () => {
  useDocumentMeta({
    title: "Story Arc — Sonal Sai | Full Stack Software Engineer",
    description:
      "Engineering story arc of Sonal Sai: full-stack skills across React 19, Python, TypeScript, real-time systems, DevSecOps, and Computer Engineering at MTI Thrissur.",
    path: "/about",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <MangaChapterSpine showSpine={false} />
      <Navbar />
      <main className={styles.page}>
        {/* Night-Mode Story Header */}
        <section className={styles.heroBanner}>
          <div className={styles.halftoneOverlay} aria-hidden="true" />
          <div className={styles.container}>
            <Link to="/" className={styles.backLink}>
              <BsArrowLeft />
              <span>Back to Volume 01</span>
            </Link>

            <div className={styles.headerGrid}>
              <motion.div
                className={styles.headerContent}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={inkSpring}
              >
                <span className={styles.kicker}>
                  {"STORY ARC // 物語 — PERSONAL ENGINEERING JOURNEY"}
                </span>
                <h1 className={styles.title}>MY ENGINEERING ARC</h1>
                <p className={styles.subtitle}>{profileSummary.bioShort}</p>
              </motion.div>

              <motion.figure
                className={styles.portraitPanel}
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                transition={{ ...inkSpring, delay: 0.15 }}
              >
                <img
                  src="/IMG_20260919_115039.jpeg"
                  width="900"
                  height="1600"
                  decoding="async"
                  alt="Sonal Sai looking up at the sky"
                />
                <div className={styles.portraitTone} aria-hidden="true" />
                <figcaption className={styles.portraitSfx}>ゴゴゴ...</figcaption>
              </motion.figure>
            </div>
          </div>
        </section>

        {/* Core Engineering Pillars (Skills & Craft Only) */}
        <section className={styles.paperSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>
                {"POWER SYSTEM // CORE DISCIPLINES"}
              </span>
              <h2 className={styles.sectionTitle}>
                HOW I ARCHITECT &amp; SHIP SOFTWARE
              </h2>
              <p className={styles.sectionLead}>
                Four engineering pillars sharpened across full-stack web
                applications, real-time pipelines, container security, and
                personal indie builds.
              </p>
            </div>

            <div className={styles.arcGrid}>
              {engineeringPillars.map((pillar, idx) => (
                <MangaPanel
                  key={pillar.code}
                  wipeFrom={PILLAR_WIPES[idx % PILLAR_WIPES.length]}
                  narration={pillar.code}
                  variant="paper"
                  delay={idx * 0.06}
                  className={styles.arcCard}
                >
                  <div className={styles.arcInner}>
                    <h3 className={styles.arcTitle}>{pillar.title}</h3>
                    <p className={styles.arcStack}>{pillar.stack}</p>
                    <ul className={styles.arcPoints}>
                      {pillar.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </MangaPanel>
              ))}
            </div>
          </div>
        </section>

        {/* Career & Education Timeline */}
        <section className={styles.nightSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTagWhite}>{"CHRONOLOGY // 年表"}</span>
              <h2 className={styles.sectionTitleLight}>
                EXPERIENCE &amp; EDUCATION
              </h2>
            </div>

            <div className={styles.timeline}>
              {careerTimeline.map((entry, idx) => (
                <motion.div
                  key={entry.period}
                  className={styles.timelineCard}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ ...inkSpring, delay: idx * 0.08 }}
                >
                  <span className={styles.yearBadge}>{entry.period}</span>
                  <h3 className={styles.role}>{entry.role}</h3>
                  <p className={styles.org}>{entry.org}</p>
                  <p className={styles.desc}>{entry.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
