import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaGithub, FaLock } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { projects, buildPrivateAccessMailto } from "../../constants/data";
import styles from "./Projects.module.scss";

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (customDelay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.56,
      delay: customDelay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const tagContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Interactive screenshot container featuring restrained vertical parallax
 * and custom hover badge notifications on pointer-fine desktop devices.
 */
const ProjectVisualStage = ({
  project,
  enableParallax,
  reduceMotion,
  onOpenDossier,
  onCursorEnter,
  onCursorLeave,
}) => {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const yOffset = useTransform(
    scrollYProgress,
    [0, 1],
    enableParallax ? [-14, 14] : [0, 0]
  );

  const primaryVisual = project.visuals?.[0];
  const secondaryVisual = project.visuals?.[1];
  const isWide =
    project.layoutVariant === "flagship" ||
    project.layoutVariant === "contrasting" ||
    project.layoutVariant === "wide";
  const isLightSubject = primaryVisual?.frameTheme === "light";

  if (!primaryVisual) return null;

  return (
    <button
      ref={stageRef}
      type="button"
      className={styles.visualTrigger}
      onClick={() => onOpenDossier(project.slug)}
      onMouseEnter={onCursorEnter}
      onMouseLeave={onCursorLeave}
      aria-label={`Open full case study dossier for ${project.shortName}`}
    >
      <div className={styles.viewportBar}>
        <span className={styles.viewportDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{primaryVisual.caption}</span>
      </div>

      <div
        className={`${styles.imageViewport} ${
          isWide ? styles.imageViewportWide : styles.imageViewportCompact
        } ${isLightSubject ? styles.lightSubjectFrame : ""}`}
      >
        <motion.div
          className={styles.parallaxTrack}
          style={
            reduceMotion || !enableParallax ? undefined : { y: yOffset }
          }
        >
          <img
            src={primaryVisual.src}
            alt={primaryVisual.alt}
            loading="lazy"
            className={`${styles.visualImage} ${
              primaryVisual.cropBottom ? styles.cropBottom : ""
            }`}
          />
        </motion.div>
        <div className={styles.visualVignette} aria-hidden="true" />
      </div>

      {secondaryVisual && (
        <div
          className={`${styles.insetFrame} ${
            project.id === "gamehub" ? styles.insetLeft : ""
          }`}
          aria-hidden="true"
        >
          <img src={secondaryVisual.src} alt="" loading="lazy" />
          <span className={styles.insetLabel}>
            {project.id === "xlernz" ? "CURRICULUM RINGS" : "ARCADE PORTAL"}
          </span>
        </div>
      )}
    </button>
  );
};

ProjectVisualStage.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    shortName: PropTypes.string.isRequired,
    layoutVariant: PropTypes.string,
    visuals: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
        caption: PropTypes.string,
        cropBottom: PropTypes.bool,
        frameTheme: PropTypes.string,
      })
    ),
  }).isRequired,
  enableParallax: PropTypes.bool.isRequired,
  reduceMotion: PropTypes.bool.isRequired,
  onOpenDossier: PropTypes.func.isRequired,
  onCursorEnter: PropTypes.func.isRequired,
  onCursorLeave: PropTypes.func.isRequired,
};

/**
 * Editorial action row and copy column rendered inside each asymmetric work card.
 */
const ProjectCopyBlock = ({ project, reduceMotion }) => {
  const highlightsPreview = project.highlights.slice(
    0,
    project.layoutVariant === "medium" || project.layoutVariant === "horizontal"
      ? 3
      : 4
  );

  return (
    <div className={styles.copyColumn}>
      <div className={styles.cardTopLine}>
        <div className={styles.numberLockup}>
          <span className={styles.projectNum}>{project.number}</span>
          <span className={styles.jpMicro} lang="ja">
            {project.jpLabel}
          </span>
        </div>
        <span className={styles.categoryPill}>{project.category}</span>
      </div>

      <Link
        to={`/projects/${project.slug}`}
        className={styles.projectTitleLink}
      >
        <h3 className={styles.projectTitle}>{project.name}</h3>
      </Link>

      <p className={styles.description}>{project.description}</p>

      <ul className={styles.highlightList} aria-label={`${project.shortName} highlights`}>
        {highlightsPreview.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {project.id === "swiftdrop" && (
        <div className={styles.p2pTelemetryBar} aria-label="Peer transfer pipeline">
          <span className={styles.telemetryNode}>SENDER [16KB SCTP]</span>
          <span className={styles.telemetryArrow} aria-hidden="true">
            &#8644;
          </span>
          <span className={styles.telemetryNode}>WS SIGNAL ROOM</span>
          <span className={styles.telemetryArrow} aria-hidden="true">
            &#8644;
          </span>
          <span className={styles.telemetryNode}>DIRECT P2P BLOB</span>
        </div>
      )}

      <motion.div
        className={styles.techList}
        aria-label={`${project.shortName} stack`}
        variants={reduceMotion ? undefined : tagContainerVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.25 }}
      >
        {project.technologies.map((tech) => (
          <motion.span
            key={tech.name}
            className={styles.techTag}
            variants={reduceMotion ? undefined : tagVariants}
          >
            <span className={styles.techIcon} aria-hidden="true">
              {tech.icon}
            </span>
            <span>{tech.name}</span>
          </motion.span>
        ))}
      </motion.div>

      {project.sourceRepoNote && project.visibility === "public" && (
        <span className={styles.sourceNote}>{project.sourceRepoNote}</span>
      )}

      <div className={styles.actions}>
        <Link
          to={`/projects/${project.slug}`}
          className={`${styles.actionBtn} ${styles.primaryDossierBtn}`}
        >
          <span>View Dossier</span>
          <span className={styles.arrowShift} aria-hidden="true">
            <FiArrowRight />
          </span>
        </Link>

        {project.deployed && project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.actionBtn} ${styles.liveBtn}`}
            aria-label={`Open live deployment of ${project.shortName}`}
          >
            <FiExternalLink aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}

        {project.visibility === "public" && project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionBtn}
            aria-label={`View GitHub repository for ${project.shortName}`}
          >
            <FaGithub aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        ) : (
          <a
            href={buildPrivateAccessMailto(project.shortName)}
            className={`${styles.actionBtn} ${styles.privateBtn}`}
            aria-label={`Request private repository access for ${project.shortName}`}
          >
            <FaLock aria-hidden="true" />
            <span>Request Repo</span>
          </a>
        )}
      </div>
    </div>
  );
};

ProjectCopyBlock.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
    jpLabel: PropTypes.string.isRequired,
    shortName: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    layoutVariant: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    technologies: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        icon: PropTypes.node.isRequired,
      })
    ).isRequired,
    visibility: PropTypes.string.isRequired,
    sourceRepoNote: PropTypes.string,
    deployed: PropTypes.bool,
    githubUrl: PropTypes.string,
    liveUrl: PropTypes.string,
  }).isRequired,
  reduceMotion: PropTypes.bool.isRequired,
};

const VARIANT_CLASS_MAP = {
  flagship: styles.variantFlagship,
  contrasting: styles.variantContrasting,
  medium: styles.variantMedium,
  wide: styles.variantWide,
  horizontal: styles.variantHorizontal,
};

const Projects = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(shouldReduceMotion);

  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  const pointerX = useMotionValue(-160);
  const pointerY = useMotionValue(-160);
  const smoothX = useSpring(pointerX, { stiffness: 420, damping: 32, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const desktopMedia = window.matchMedia("(min-width: 1025px)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const updateDevice = () =>
      setIsDesktopViewport(desktopMedia.matches && !coarsePointer.matches);
    updateDevice();

    desktopMedia.addEventListener("change", updateDevice);
    coarsePointer.addEventListener("change", updateDevice);
    return () => {
      desktopMedia.removeEventListener("change", updateDevice);
      coarsePointer.removeEventListener("change", updateDevice);
    };
  }, []);

  const handleOpenDossier = (slug) => {
    setCursorVisible(false);
    navigate(`/projects/${slug}`);
  };

  const handleSectionMouseMove = (event) => {
    if (!isDesktopViewport || reduceMotion) return;
    pointerX.set(event.clientX + 16);
    pointerY.set(event.clientY - 18);
  };

  const handleVisualCursorEnter = (event) => {
    if (!isDesktopViewport || reduceMotion) return;
    const targetX = event.clientX + 16;
    const targetY = event.clientY - 18;
    pointerX.jump(targetX);
    pointerY.jump(targetY);
    smoothX.jump(targetX);
    smoothY.jump(targetY);
    setCursorVisible(true);
  };

  const handleJumpCard = (projectId) => {
    const el = document.getElementById(`project-${projectId}`);
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const enableParallax = isDesktopViewport && !reduceMotion;

  return (
    <section
      className={styles.projects}
      id="projects"
      aria-labelledby="projects-section-heading"
      onMouseMove={handleSectionMouseMove}
    >
      <div className={styles.gridOverlay} aria-hidden="true" />
      <span className={styles.jpWatermark} aria-hidden="true" lang="ja">
        作品記録
      </span>

      {/* Desktop fine-pointer floating hover cursor badge */}
      {isDesktopViewport && !reduceMotion && cursorVisible && (
        <motion.div
          className={styles.hoverCursor}
          style={{ x: smoothX, y: smoothY }}
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.86 }}
          transition={{ duration: 0.16 }}
          aria-hidden="true"
        >
          <span>VIEW PROJECT</span>
          <FiArrowUpRight />
        </motion.div>
      )}

      <div className={styles.inner}>
        {/* Editorial Section Header */}
        <motion.header
          className={styles.header}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>
              PROJECT ARCHIVE / <span lang="ja">作品記録</span>
            </span>

            <div className={styles.classificationMeta}>
              <span className={styles.metaPair}>
                PROJECT COUNT <strong>05</strong>
              </span>
              <span className={styles.metaPair}>
                CLASSIFICATION <strong>INDEPENDENT BUILDS</strong>
              </span>
            </div>
          </div>

          <div className={styles.headerGrid}>
            <h2 id="projects-section-heading" className={styles.title}>
              SELECTED WORKS<span className={styles.titleDot}>.</span>
            </h2>

            <div className={styles.subtitleBlock}>
              <p className={styles.subtitle}>
                A collection of ideas turned into functional products,
                experiments, and engineering solutions.
              </p>

              <nav
                className={styles.chapterQuickNav}
                aria-label="Project archive quick index"
              >
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={styles.quickJump}
                    onClick={() => handleJumpCard(p.id)}
                  >
                    <span className={styles.quickNum}>{p.number}</span>
                    <span>{p.shortName}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className={styles.scanRail} aria-hidden="true">
            <div className={styles.scanBeam} />
          </div>
        </motion.header>

        {/* Strict Order 01 -> 05 Asymmetric Editorial Showcase */}
        <div className={styles.showcaseGrid}>
          {projects.map((project, idx) => {
            const variantClass =
              VARIANT_CLASS_MAP[project.layoutVariant] || styles.variantMedium;
            const isSplit =
              project.layoutVariant === "flagship" ||
              project.layoutVariant === "contrasting" ||
              project.layoutVariant === "horizontal";
            const isReversed = project.layoutVariant === "contrasting";

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                className={`${styles.projectCard} ${variantClass}`}
                variants={reduceMotion ? undefined : cardVariants}
                custom={isDesktopViewport ? Math.min(idx * 0.05, 0.15) : 0}
                initial={reduceMotion ? false : "hidden"}
                whileInView={reduceMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.14 }}
              >
                {/* Preserved anchor IDs so AboutSection dossier chips still scroll directly here */}
                {project.aliasIds?.map((alias) => (
                  <span
                    key={alias}
                    id={`project-${alias}`}
                    className={styles.aliasAnchor}
                    aria-hidden="true"
                  />
                ))}

                {isSplit ? (
                  <div
                    className={`${styles.splitRow} ${
                      isReversed ? styles.splitRowReversed : ""
                    }`}
                  >
                    <ProjectCopyBlock
                      project={project}
                      reduceMotion={reduceMotion}
                    />
                    <div className={styles.visualColumn}>
                      <ProjectVisualStage
                        project={project}
                        enableParallax={enableParallax}
                        reduceMotion={reduceMotion}
                        onOpenDossier={handleOpenDossier}
                        onCursorEnter={handleVisualCursorEnter}
                        onCursorLeave={() => setCursorVisible(false)}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <ProjectVisualStage
                      project={project}
                      enableParallax={enableParallax}
                      reduceMotion={reduceMotion}
                      onOpenDossier={handleOpenDossier}
                      onCursorEnter={(e) => {
                        if (!isDesktopViewport || reduceMotion) return;
                        pointerX.set(e.clientX + 16);
                        pointerY.set(e.clientY - 18);
                        setCursorVisible(true);
                      }}
                      onCursorLeave={() => setCursorVisible(false)}
                    />
                    <ProjectCopyBlock
                      project={project}
                      reduceMotion={reduceMotion}
                    />
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
