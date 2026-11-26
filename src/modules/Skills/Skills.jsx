import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories, skills } from "../../constants/data";
import styles from "./Skills.module.scss";
import { inkSpring, viewportOnce } from "../../utils/mangaMotion";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const activeList = skills[activeCategory] || [];

  return (
    <section className={styles.skills} id="skills">
      <div className={styles.halftoneRight} aria-hidden="true" />
      <div className={styles.halftoneLeft} aria-hidden="true" />

      <div className={styles.container}>
        {/* Section Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={inkSpring}
        >
          <div className={styles.titleRow}>
            <h2 className={styles.title}>
              SKILLS &amp; ARSENAL <span className={styles.slash}>/</span>
            </h2>
            <span className={styles.jpLabel}>
              {"CHAPTER 03 // スキル一覧"}
            </span>
          </div>
          <p className={styles.subtitle}>
            Full-stack engineering skills across React 19, TypeScript, Python,
            real-time streaming, multi-tenant security, and DevSecOps.
          </p>
        </motion.div>

        {/* Skewed RPG Category Selector */}
        <div className={styles.categories} role="tablist" aria-label="Skill categories">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.categoryBtn} ${
                  isActive ? styles.active : ""
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    className={styles.activeTabBg}
                    transition={inkSpring}
                  />
                )}
                <span className={styles.tabInner}>
                  <span className={styles.tabIcon}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Manga-Panel Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className={styles.bentoGrid}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={inkSpring}
          >
            {activeList.map((skill, idx) => (
              <motion.article
                key={skill.name}
                className={`${styles.skillCard} ${
                  skill.featured ? styles.featuredCard : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...inkSpring, delay: idx * 0.045 }}
              >
                {skill.featured && (
                  <>
                    <div className={styles.burstLines} aria-hidden="true" />
                    <div className={styles.rankStamp}>
                      <span>{skill.rank || "S-RANK"}</span>
                      <small>MAIN</small>
                    </div>
                  </>
                )}

                <div className={styles.cardBody}>
                  <div className={styles.cardTop}>
                    <div className={styles.iconBox}>{skill.icon}</div>
                    <h3 className={styles.skillName}>{skill.name}</h3>
                  </div>

                  <p className={styles.skillContext}>{skill.context}</p>

                  {skill.tags && (
                    <div className={styles.skillTags}>
                      {skill.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
