import { useRef } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { FaGithub, FaLock } from "react-icons/fa";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { projects, buildPrivateAccessMailto } from "../../constants/data";
import {
  clipMaskWipe,
  depthParallax,
  gsap,
  revealMaskedText,
  useEditorialScope,
} from "../../utils/editorialMotion";
import styles from "./Projects.module.scss";

const MASK_DIRECTION_BY_VARIANT = {
  flagship: "left",
  contrasting: "right",
  medium: "bottom",
  wide: "bottom",
  horizontal: "diagonal",
};

/**
 * Interactive screenshot container revealed via directional GSAP clip-path mask
 * and tagged with data-cursor="project" for the global EditorialCursor VIEW PROJECT badge.
 */
const ProjectVisualStage = ({ project, onOpenDossier }) => {
  const primaryVisual = project.visuals?.[0];
  const secondaryVisual = project.visuals?.[1];
  const isWide =
    project.layoutVariant === "flagship" ||
    project.layoutVariant === "contrasting" ||
    project.layoutVariant === "wide";
  const isLightSubject = primaryVisual?.frameTheme === "light";
  const maskDirection =
    MASK_DIRECTION_BY_VARIANT[project.layoutVariant] || "bottom";

  if (!primaryVisual) return null;

  return (
    <button
      type="button"
      className={styles.visualTrigger}
      onClick={() => onOpenDossier(project.slug)}
      data-cursor="project"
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
        data-proj-mask={maskDirection}
      >
        <div className={styles.parallaxTrack} data-proj-parallax>
          <img
            src={primaryVisual.src}
            alt={primaryVisual.alt}
            loading="lazy"
            className={`${styles.visualImage} ${
              primaryVisual.cropBottom ? styles.cropBottom : ""
            }`}
          />
        </div>
        <div className={styles.visualVignette} aria-hidden="true" />
      </div>

      {secondaryVisual && (
        <div
          className={`${styles.insetFrame} ${
            project.id === "gamehub" ? styles.insetLeft : ""
          }`}
          data-proj-inset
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
  onOpenDossier: PropTypes.func.isRequired,
};

/**
 * Editorial action row and copy column rendered inside each asymmetric work showcase.
 */
const ProjectCopyBlock = ({ project }) => {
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
          <span className={styles.projectNum} data-proj-num>
            {project.number}
          </span>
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
        <h3 className={styles.projectTitle}>
          <span className={styles.titleMask}>
            <span className={styles.titleInner} data-proj-title>
              {project.name}
            </span>
          </span>
        </h3>
      </Link>

      <p className={styles.description}>{project.description}</p>

      <ul
        className={styles.highlightList}
        aria-label={`${project.shortName} highlights`}
      >
        {highlightsPreview.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {project.id === "swiftdrop" && (
        <div
          className={styles.p2pTelemetryBar}
          aria-label="Peer transfer pipeline"
        >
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

      <div className={styles.techList} aria-label={`${project.shortName} stack`}>
        {project.technologies.map((tech) => (
          <span key={tech.name} className={styles.techTag} data-proj-tag>
            <span className={styles.techIcon} aria-hidden="true">
              {tech.icon}
            </span>
            <span>{tech.name}</span>
          </span>
        ))}
      </div>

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
  const sectionRef = useRef(null);

  useEditorialScope(sectionRef, ({ conditions, scope }) => {
    const { desktop, tablet, reduced } = conditions;
    const parallaxScale = desktop ? 1 : tablet ? 0.5 : 0;

    if (reduced) {
      gsap.set(
        scope.querySelectorAll(
          "[data-proj-head], [data-proj-card], [data-proj-mask], [data-proj-num], [data-proj-title], [data-proj-tag]"
        ),
        { clearProps: "all", opacity: 1 }
      );
      return undefined;
    }

    // 1. Background Japanese calligraphy watermark subtle parallax
    const watermarkEl = scope.querySelector("[data-proj-watermark]");
    if (watermarkEl && parallaxScale > 0) {
      depthParallax(watermarkEl, {
        trigger: scope,
        fromY: -24 * parallaxScale,
        toY: 28 * parallaxScale,
        scrub: 0.7,
      });
    }

    // 2. Section Header choreography
    const headerEl = scope.querySelector("[data-proj-head]");
    const headerTitle = scope.querySelector("[data-proj-head-title]");
    if (headerTitle) {
      revealMaskedText(headerTitle, {
        trigger: headerEl || headerTitle,
        start: "top 86%",
        duration: 0.75,
      });
    }

    // 3. Asymmetric showcases (01 Xlernz -> 05 SwiftDrop)
    const cards = gsap.utils.toArray(scope.querySelectorAll("[data-proj-card]"));
    cards.forEach((card) => {
      const numEl = card.querySelector("[data-proj-num]");
      const titleEl = card.querySelector("[data-proj-title]");
      const maskEl = card.querySelector("[data-proj-mask]");
      const parallaxEl = card.querySelector("[data-proj-parallax]");
      const insetEl = card.querySelector("[data-proj-inset]");
      const tags = card.querySelectorAll("[data-proj-tag]");

      const cardTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 84%",
          once: true,
        },
      });

      cardTl.fromTo(
        card,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.54, ease: "power3.out", clearProps: "transform" },
        0
      );

      if (numEl) {
        cardTl.fromTo(
          numEl,
          { opacity: 0, y: 18, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out", clearProps: "transform" },
          0.08
        );
      }

      if (titleEl) {
        cardTl.fromTo(
          titleEl,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, ease: "power4.out", clearProps: "transform" },
          0.12
        );
      }

      if (tags.length) {
        cardTl.fromTo(
          tags,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: 0.045,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.24
        );
      }

      // Directional editorial mask wipe on application screenshot stage
      if (maskEl) {
        const direction = maskEl.getAttribute("data-proj-mask") || "bottom";
        clipMaskWipe(maskEl, {
          direction,
          trigger: card,
          start: "top 82%",
          duration: 0.88,
          delay: 0.1,
          scaleFrom: 1.05,
        });
      }

      // GPU vertical scroll parallax on screenshot tracks & secondary floating insets
      if (parallaxEl && parallaxScale > 0) {
        depthParallax(parallaxEl, {
          trigger: card,
          fromY: -16 * parallaxScale,
          toY: 16 * parallaxScale,
          scrub: 0.65,
        });
      }

      if (insetEl && parallaxScale > 0) {
        depthParallax(insetEl, {
          trigger: card,
          fromY: 14 * parallaxScale,
          toY: -12 * parallaxScale,
          scrub: 0.6,
        });
      }
    });

    return undefined;
  }, []);

  const handleOpenDossier = (slug) => {
    navigate(`/projects/${slug}`);
  };

  const handleJumpCard = (projectId) => {
    const el = document.getElementById(`project-${projectId}`);
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={styles.projects}
      id="projects"
      aria-labelledby="projects-section-heading"
    >
      <div className={styles.gridOverlay} aria-hidden="true" />
      <span
        className={styles.jpWatermark}
        data-proj-watermark
        aria-hidden="true"
        lang="ja"
      >
        作品記録
      </span>

      <div className={styles.inner}>
        {/* Editorial Section Header */}
        <header className={styles.header} data-proj-head>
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
              <span className={styles.titleMask}>
                <span className={styles.titleInner} data-proj-head-title>
                  SELECTED WORKS<span className={styles.titleDot}>.</span>
                </span>
              </span>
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
        </header>

        {/* Strict Order 01 -> 05 Asymmetric Editorial Showcase */}
        <div className={styles.showcaseGrid}>
          {projects.map((project) => {
            const variantClass =
              VARIANT_CLASS_MAP[project.layoutVariant] || styles.variantMedium;
            const isSplit =
              project.layoutVariant === "flagship" ||
              project.layoutVariant === "contrasting" ||
              project.layoutVariant === "horizontal";
            const isReversed = project.layoutVariant === "contrasting";

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                data-proj-card
                className={`${styles.projectCard} ${variantClass}`}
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
                    <ProjectCopyBlock project={project} />
                    <div className={styles.visualColumn}>
                      <ProjectVisualStage
                        project={project}
                        onOpenDossier={handleOpenDossier}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <ProjectVisualStage
                      project={project}
                      onOpenDossier={handleOpenDossier}
                    />
                    <ProjectCopyBlock project={project} />
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
