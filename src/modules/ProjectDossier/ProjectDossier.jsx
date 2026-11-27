import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLock } from "react-icons/fa";
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { projects, buildPrivateAccessMailto } from "../../constants/data";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import styles from "./ProjectDossier.module.scss";

const fadeSection = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const ProjectDossier = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(shouldReduceMotion);

  const projectIndex = projects.findIndex(
    (p) =>
      p.slug === slug ||
      p.id === slug ||
      (Array.isArray(p.aliasIds) && p.aliasIds.includes(slug))
  );
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  const [activeVisualIdx, setActiveVisualIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useDocumentMeta({
    title: project
      ? `${project.shortName} (${project.number}) — Sonal Sai Project Dossier`
      : "Project Not Found — Sonal Sai",
    description: project
      ? project.description
      : "Requested engineering project dossier could not be found.",
    path: project ? `/projects/${project.slug}` : "/projects",
  });

  useEffect(() => {
    setActiveVisualIdx(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (project) {
        navigate("/", { state: { scrollTo: `project-${project.id}` } });
      } else {
        navigate("/", { state: { scrollTo: "projects" } });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, navigate, project]);

  if (!project) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.notFoundWrap}>
            <span className={styles.sectionLabel}>404 // ARCHIVE ENTRY MISSING</span>
            <h1 className={styles.title}>PROJECT DOSSIER NOT FOUND</h1>
            <p className={styles.bodyCopy}>
              The requested project record does not exist in the selected works
              archive.
            </p>
            <div>
              <button
                type="button"
                className={styles.backBtn}
                onClick={() => navigate("/", { state: { scrollTo: "projects" } })}
              >
                <FiArrowLeft aria-hidden="true" />
                <span>Back to Selected Works</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const activeVisual =
    project.visuals[activeVisualIdx] || project.visuals[0];

  const handleBackToArchive = () => {
    navigate("/", { state: { scrollTo: `project-${project.id}` } });
  };

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={handleBackToArchive}
          >
            <FiArrowLeft aria-hidden="true" />
            <span>Back to Selected Works</span>
          </button>

          <div className={styles.breadcrumb}>
            <span className={styles.crumbNum}>VOL. {project.number} / 05</span>
            <span>&#47;&#47;</span>
            <span>{project.shortName}</span>
            <span>&#47;&#47;</span>
            <span lang="ja">{project.jpLabel}</span>
          </div>

          <nav className={styles.pager} aria-label="Switch project dossier">
            <Link
              to={`/projects/${prevProject.slug}`}
              className={styles.pagerLink}
              aria-label={`Previous project: ${prevProject.shortName}`}
            >
              <FiArrowLeft aria-hidden="true" />
              <span>{prevProject.number}</span>
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className={styles.pagerLink}
              aria-label={`Next project: ${nextProject.shortName}`}
            >
              <span>{nextProject.number}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.container}>
        {/* 01 // INTRODUCTION */}
        <motion.section
          className={styles.heroSection}
          variants={reduceMotion ? undefined : fadeSection}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          aria-labelledby="dossier-title"
        >
          <div className={styles.heroMetaRow}>
            <span className={styles.actBadge}>
              {project.chapter} &#47;&#47; {project.shortName}
            </span>
            <span className={styles.categoryLabel}>{project.category}</span>
            <span className={styles.statusLabel}>{project.statusLabel}</span>
          </div>

          <div className={styles.heroTitleGrid}>
            <div className={styles.bigIndex} aria-hidden="true">
              {project.number}
            </div>

            <div className={styles.heroCopy}>
              <span className={styles.sectionLabel}>01 // INTRODUCTION</span>
              <h1 id="dossier-title" className={styles.title}>
                {project.name}
              </h1>
              <p className={styles.intro}>{project.description}</p>

              <div className={styles.heroActions}>
                {project.deployed && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.ctaBtn} ${styles.ctaPrimary}`}
                  >
                    <FiExternalLink aria-hidden="true" />
                    <span>Open Live Deployment</span>
                  </a>
                )}

                {project.visibility === "public" && project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaBtn}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>
                      View GitHub ({project.sourceRepoNote.replace("Source repository: ", "")})
                    </span>
                  </a>
                ) : (
                  <a
                    href={buildPrivateAccessMailto(project.shortName)}
                    className={`${styles.ctaBtn} ${styles.ctaPrivate}`}
                  >
                    <FaLock aria-hidden="true" />
                    <span>Private Repo &middot; Request Access</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 07 // VISUALS & SYSTEM CAPTURES */}
        {activeVisual && (
          <motion.section
            className={styles.gallerySection}
            variants={reduceMotion ? undefined : fadeSection}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
            aria-label="Project visuals and system screenshots"
          >
            <div className={styles.galleryHeader}>
              <span className={styles.sectionLabel}>
                07 // VISUALS &amp; INTERFACE CAPTURES
              </span>

              {project.visuals.length > 1 && (
                <div
                  className={styles.visualTabs}
                  role="tablist"
                  aria-label="Select screenshot plate"
                >
                  {project.visuals.map((vis, idx) => (
                    <button
                      key={vis.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeVisualIdx}
                      className={`${styles.visualTab} ${
                        idx === activeVisualIdx ? styles.visualTabActive : ""
                      }`}
                      onClick={() => setActiveVisualIdx(idx)}
                    >
                      Plate 0{idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.galleryFrame}>
              <div className={styles.galleryTopBar}>
                <span>{activeVisual.caption}</span>
                <button
                  type="button"
                  className={styles.zoomBtn}
                  onClick={() => setLightboxOpen(true)}
                >
                  <FiMaximize2 aria-hidden="true" />
                  <span>Inspect Full View</span>
                </button>
              </div>

              <div
                className={`${styles.galleryStage} ${
                  activeVisual.cropBottom ? styles.cropBottomGallery : ""
                } ${
                  activeVisual.frameTheme === "light"
                    ? styles.lightGalleryBezel
                    : ""
                }`}
              >
                <img src={activeVisual.src} alt={activeVisual.alt} />
              </div>
            </div>
          </motion.section>
        )}

        {/* 02 PROBLEM, 03 SOLUTION, 04 CORE FEATURES, 06 STACK, 09/10 REPO & DEPLOY */}
        <section className={styles.briefGrid} aria-label="Technical breakdown">
          <div className={styles.columnStack}>
            <div className={`${styles.panel} ${styles.problemPanel}`}>
              <span className={styles.sectionLabel}>02 // PROBLEM STATEMENT</span>
              <p className={styles.bodyCopy}>{project.problemStatement}</p>
            </div>

            <div className={styles.panel}>
              <span className={styles.sectionLabel}>
                03 // ENGINEERING SOLUTION
              </span>
              <p className={styles.bodyCopy}>{project.solution}</p>
            </div>

            <div className={styles.panel}>
              <span className={styles.sectionLabel}>
                04 // CORE FEATURES &amp; CAPABILITIES
              </span>
              <ul className={styles.featureList}>
                {project.highlights.map((feature, idx) => (
                  <li key={feature}>
                    <span className={styles.featureIdx}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className={styles.columnStack} aria-label="Stack and delivery metadata">
            <div className={styles.panel}>
              <span className={styles.sectionLabel}>06 // TECH STACK</span>
              <div className={styles.stackGrid}>
                {project.technologies.map((tech) => (
                  <div key={tech.name} className={styles.stackRow}>
                    <span className={styles.stackIcon} aria-hidden="true">
                      {tech.icon}
                    </span>
                    <div className={styles.stackText}>
                      <strong>{tech.name}</strong>
                      <span>{tech.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.sectionLabel}>
                09 &amp; 10 // REPOSITORY &amp; DEPLOYMENT
              </span>
              <div className={styles.repoSummaryList}>
                <div className={styles.repoFact}>
                  <span>09 // GitHub Repository</span>
                  {project.visibility === "public" && project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.githubUrl.replace("https://", "")}
                    </a>
                  ) : (
                    <strong>Private Repository (Walkthrough available on request)</strong>
                  )}
                </div>

                <div className={styles.repoFact}>
                  <span>10 // Live Deployment</span>
                  {project.deployed && project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.liveUrl}
                    </a>
                  ) : (
                    <strong>
                      Private / Local Containerized Build — No unverified public demo
                    </strong>
                  )}
                </div>

                {project.sourceRepoNote && project.visibility === "public" && (
                  <div className={styles.repoFact}>
                    <span>Archive Note</span>
                    <strong>{project.sourceRepoNote}</strong>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </section>

        {/* 05 // TECHNICAL ARCHITECTURE */}
        <motion.section
          className={styles.architectureSection}
          variants={reduceMotion ? undefined : fadeSection}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.15 }}
          aria-label="System architecture layers"
        >
          <span className={styles.sectionLabel}>05 // TECHNICAL ARCHITECTURE</span>
          <div className={styles.archPipeline}>
            {project.architecture.map((node) => (
              <div key={node.layer} className={styles.archNode}>
                <span className={styles.archLayerTitle}>{node.layer}</span>
                <p className={styles.archDetail}>{node.detail}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 08 // ENGINEERING CHALLENGES & DECISIONS */}
        <motion.section
          variants={reduceMotion ? undefined : fadeSection}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.15 }}
          aria-label="Engineering challenges and decisions"
        >
          <span className={styles.sectionLabel}>
            08 // ENGINEERING CHALLENGES &amp; DECISIONS
          </span>
          <div className={styles.challengesGrid}>
            {project.challenges.map((challenge) => (
              <article key={challenge.title} className={styles.challengeCard}>
                <h3 className={styles.challengeTitle}>{challenge.title}</h3>
                <p className={styles.bodyCopy}>{challenge.detail}</p>
              </article>
            ))}
          </div>
        </motion.section>

        {/* NEXT PROJECT FOOTER */}
        <section className={styles.nextChapter} aria-label="Next featured work">
          <div className={styles.nextCopy}>
            <span>
              NEXT ARCHIVE RECORD &#47;&#47; {nextProject.number} OF 05
            </span>
            <h2>
              {nextProject.shortName} &mdash; {nextProject.category}
            </h2>
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            className={styles.nextLink}
          >
            <span>Open Next Dossier</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </section>
      </main>

      {/* Lightbox inspection overlay */}
      {lightboxOpen && activeVisual && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.shortName} screenshot lightbox`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className={styles.lightboxHeader}
            onClick={(e) => e.stopPropagation()}
          >
            <span>{activeVisual.caption}</span>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightboxOpen(false)}
            >
              <FiX aria-hidden="true" />
              <span>Close [ESC]</span>
            </button>
          </div>
          <div
            className={styles.lightboxImgWrap}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activeVisual.src} alt={activeVisual.alt} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDossier;
