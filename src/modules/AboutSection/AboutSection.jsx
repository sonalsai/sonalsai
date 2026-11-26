import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import LiquidLogo from "../../components/LiquidLogo/LiquidLogo";
import MangaPanel from "../../components/MangaPanel/MangaPanel";
import { storyActs } from "../../constants/data";
import styles from "./AboutSection.module.scss";
import { inkSpring, viewportOnce } from "../../utils/mangaMotion";

const WIPE_DIRECTIONS = ["left", "bottom", "right"];
const PANEL_SFX = ["ドン!", "ゴゴゴ...", "スッ!"];

const AboutSection = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.halftoneCorner} aria-hidden="true" />
      <div className={styles.container}>
        {/* Chapter 02 Masthead */}
        <motion.div
          className={styles.chapterHeader}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={inkSpring}
        >
          <div className={styles.mastheadLeft}>
            <LiquidLogo size={54} />
            <div>
              <span className={styles.kicker}>
                {"CHAPTER 02 // 物語 — ORIGIN STORY"}
              </span>
              <h2 className={styles.title}>THE ENGINEERING ARC</h2>
            </div>
          </div>

          <Link to="/about" className={styles.cta}>
            <span>Read Full Story Arc</span>
            <BsArrowRight />
          </Link>
        </motion.div>

        {/* 3-Panel Animated Comic Strip */}
        <div className={styles.comicStrip}>
          {storyActs.map((act, idx) => (
            <MangaPanel
              key={act.act}
              wipeFrom={WIPE_DIRECTIONS[idx % WIPE_DIRECTIONS.length]}
              sfx={PANEL_SFX[idx % PANEL_SFX.length]}
              narration={act.act}
              variant={idx === 1 ? "night" : "paper"}
              delay={idx * 0.1}
              parallax
              className={styles.comicPanel}
            >
              <div className={styles.panelContent}>
                <div className={styles.panelMeta}>
                  <span className={styles.jpAct}>{act.jp}</span>
                  <span className={styles.periodTag}>{act.period}</span>
                </div>

                <h3 className={styles.placeTitle}>{act.place}</h3>
                <p className={styles.panelCaption}>{act.caption}</p>

                <div className={styles.panelFooterLine}>
                  <span>{`PANEL 0${idx + 1} / 03`}</span>
                </div>
              </div>
            </MangaPanel>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
