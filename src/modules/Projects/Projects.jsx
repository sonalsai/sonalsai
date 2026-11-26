import { useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaGithub,
  FaExternalLinkAlt,
  FaLock,
  FaEnvelope,
} from "react-icons/fa";
import {
  projects,
  projectCategories,
  buildPrivateAccessMailto,
} from "../../constants/data";
import styles from "./Projects.module.scss";
import { inkSpring, viewportOnce } from "../../utils/mangaMotion";

const ProjectPreview = ({ type, title }) => {
  switch (type) {
    case "bpmn":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.bpmnFlow}>
            <span className={styles.bpmnNode}>START</span>
            <span className={styles.bpmnArrow}>&rarr;</span>
            <span className={`${styles.bpmnNode} ${styles.bpmnTask}`}>
              BPMN ENGINE
            </span>
            <span className={styles.bpmnArrow}>&rarr;</span>
            <span className={styles.bpmnNode}>RLS</span>
          </div>
          <span className={styles.previewTag}>MULTI-TENANT WORKFLOW</span>
        </div>
      );
    case "waveform":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.waveBars}>
            {[38, 72, 52, 92, 64, 84, 44, 78, 56, 88, 42].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <span className={`${styles.previewTag} ${styles.whiteTag}`}>
            LIVE TRANSCRIPT
          </span>
        </div>
      );
    case "p2p":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.dropBox}>
            <span>DROP FILES // P2P</span>
          </div>
          <span className={styles.previewTag}>WEBRTC DIRECT</span>
        </div>
      );
    case "api":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.apiMock}>
            <span className={styles.httpMethod}>POST</span>
            <span className={styles.httpPath}>/graphql • ws • sse</span>
          </div>
          <span className={`${styles.previewTag} ${styles.whiteTag}`}>
            LOCAL-FIRST IDE
          </span>
        </div>
      );
    case "manga":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.mangaPages}>
            <div className={styles.miniPage}>CH.01</div>
            <div className={styles.miniPage}>第02話</div>
          </div>
          <span className={styles.previewTag}>KOTLIN • COMPOSE</span>
        </div>
      );
    case "terminal":
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.termBox}>
            <span>$ git rebase -i HEAD~3</span>
            <small>LEVEL PASSED // +100 XP</small>
          </div>
        </div>
      );
    default:
      return (
        <div className={styles.previewScene} aria-hidden="true">
          <div className={styles.defaultMock}>
            <span>{title.toUpperCase()}</span>
          </div>
        </div>
      );
  }
};

ProjectPreview.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string.isRequired,
};

const getBadgeConfig = (project) => {
  if (project.visibility === "private") {
    return { label: "PRIVATE REPO", className: styles.badgePrivate };
  }
  if (project.deployed) {
    return { label: "DEPLOYED", className: styles.badgeDeployed };
  }
  return { label: "PUBLIC REPO", className: styles.badgePublic };
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.halftoneBg} aria-hidden="true" />
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={inkSpring}
        >
          <div className={styles.headerTop}>
            <div>
              <span className={styles.kicker}>
                {"CHAPTER 04 // 連載作品 — PERSONAL ARCHIVE"}
              </span>
              <h2 className={styles.title}>FEATURED CHAPTERS / PROJECTS</h2>
            </div>
            <div className={styles.chapterCounter}>
              CH. 01 &ndash; {String(projects.length).padStart(2, "0")}
            </div>
          </div>

          <p className={styles.subtitle}>
            Personal developer workspaces, real-time WebRTC/WebSocket tools,
            interactive learning platforms, and Android builds. Private
            repositories include a direct access-request button.
          </p>

          {/* Category Filter Tabs */}
          <div className={styles.filterBar} role="tablist" aria-label="Filter projects">
            {projectCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.activeFilter : ""
                  }`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className={styles.activeFilterBg}
                      transition={inkSpring}
                    />
                  )}
                  <span className={styles.filterText}>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Manga Panel Grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const badge = getBadgeConfig(project);
              const isPrivate = project.visibility === "private";

              return (
                <motion.article
                  key={project.id}
                  layout
                  className={`${styles.card} ${
                    project.featured && activeFilter === "all"
                      ? styles.featuredCard
                      : ""
                  }`}
                  initial={{
                    opacity: 0,
                    y: 22,
                    clipPath: "inset(0 0 18% 0)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0 0 0% 0)",
                  }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ ...inkSpring, delay: Math.min(index * 0.03, 0.2) }}
                >
                  <div className={styles.cardTopMeta}>
                    <span className={styles.chapterCode}>
                      {project.chapter}
                    </span>
                    <span className={`${styles.statusStamp} ${badge.className}`}>
                      {isPrivate && <FaLock className={styles.lockIcon} />}
                      {badge.label}
                    </span>
                  </div>

                  {/* Stylized Mini-UI Manga Frame */}
                  <div className={styles.previewFrame}>
                    <ProjectPreview
                      type={project.previewType}
                      title={project.name}
                    />
                  </div>

                  <h3 className={styles.projectName}>{project.name}</h3>
                  <p className={styles.description}>{project.description}</p>

                  {/* Stack Badges */}
                  <div className={styles.technologies}>
                    {project.technologies.map((tech) => (
                      <span key={tech.name} className={styles.techBadge}>
                        <span className={styles.techIcon}>{tech.icon}</span>
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className={styles.actions}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.actionBtn}
                      >
                        <FaGithub />
                        <span>View Code</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.actionBtn} ${styles.primaryBtn}`}
                      >
                        <FaExternalLinkAlt />
                        <span>Live Demo</span>
                        <FaArrowRight />
                      </a>
                    )}

                    {project.storyRoute && (
                      <Link
                        to={project.storyRoute}
                        className={`${styles.actionBtn} ${styles.primaryBtn}`}
                      >
                        <span>Read Arc Details</span>
                        <FaArrowRight />
                      </Link>
                    )}

                    {isPrivate && (
                      <a
                        href={buildPrivateAccessMailto(project.name)}
                        className={`${styles.actionBtn} ${styles.accessBtn}`}
                      >
                        <FaEnvelope />
                        <span>Request Access from Author</span>
                        <FaArrowRight />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
