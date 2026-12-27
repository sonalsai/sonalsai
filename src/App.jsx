import { Suspense, lazy, useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import HeroSection from "./modules/HeroSection/HeroSection";
import Disciplines from "./modules/Disciplines/Disciplines";
import Skills from "./modules/Skills/Skills";
import Projects from "./modules/Projects/Projects";
import Experience from "./modules/Experience/Experience";
import AboutSection from "./modules/AboutSection/AboutSection";
import ProjectDossier from "./modules/ProjectDossier/ProjectDossier";
import MangaChapterSpine from "./components/MangaChapterSpine/MangaChapterSpine";
import DomainExpansion from "./components/DomainExpansion/DomainExpansion";
import EditorialCursor from "./components/EditorialCursor/EditorialCursor";
import Footer from "./components/Footer/Footer";
import { scrollToSection } from "./utils/scrollToSection";
import { ScrollTrigger } from "./utils/editorialMotion";
import { useDocumentMeta } from "./hooks/useDocumentMeta";

const DOMAIN_SESSION_KEY = "sonalsai-domain-intro-seen";
const MangaThreeStage = lazy(() => import("./components/MangaThreeStage/MangaThreeStage"));

const LandingPage = ({
  showDomain,
  heroReady,
  onRevealStart,
  onDomainComplete,
  onReplayDomain,
}) => {
  const location = useLocation();

  useDocumentMeta({
    title: "Sonal Sai — Full Stack Software Engineer",
    description:
      "Full-stack software engineer building scalable React 19, TypeScript, Python, and real-time web applications alongside DevSecOps and Android projects.",
    path: "/",
  });

  useEffect(() => {
    if (!heroReady) return undefined;
    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => clearTimeout(refreshId);
  }, [heroReady]);

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        scrollToSection(location.state.scrollTo);
        ScrollTrigger.refresh();
      }, 100);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      {showDomain && (
        <DomainExpansion
          onRevealStart={onRevealStart}
          onComplete={onDomainComplete}
        />
      )}
      <MangaChapterSpine ready={heroReady} />
      <main role="main">
        <HeroSection heroReady={heroReady} onReplayDomain={onReplayDomain} />
        <AboutSection />
        <Disciplines />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </>
  );
};

LandingPage.propTypes = {
  showDomain: PropTypes.bool.isRequired,
  heroReady: PropTypes.bool.isRequired,
  onRevealStart: PropTypes.func.isRequired,
  onDomainComplete: PropTypes.func.isRequired,
  onReplayDomain: PropTypes.func.isRequired,
};

function App() {
  const [showDomain, setShowDomain] = useState(() => {
    try {
      return sessionStorage.getItem(DOMAIN_SESSION_KEY) !== "true";
    } catch {
      return true;
    }
  });
  const [heroReady, setHeroReady] = useState(() => !showDomain);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Prevent browser native image drag ghosts and touch long-press callouts on all images
  useEffect(() => {
    const isImageTarget = (target) => {
      if (!(target instanceof Element)) return false;
      const tag = target.tagName.toLowerCase();
      return tag === "img" || tag === "picture" || tag === "image";
    };

    const handleDragStart = (e) => {
      if (isImageTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleContextMenu = (e) => {
      if (
        isImageTarget(e.target) &&
        (e.pointerType === "touch" || e.sourceCapabilities?.firesTouchEvents)
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("dragstart", handleDragStart, true);
    document.addEventListener("contextmenu", handleContextMenu, true);
    return () => {
      document.removeEventListener("dragstart", handleDragStart, true);
      document.removeEventListener("contextmenu", handleContextMenu, true);
    };
  }, []);

  const handleDomainRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleDomainComplete = useCallback(() => {
    try {
      sessionStorage.setItem(DOMAIN_SESSION_KEY, "true");
    } catch {
      // Session storage can be unavailable in private or restricted contexts.
    }
    setHeroReady(true);
    setShowDomain(false);
  }, []);

  const handleReplayDomain = useCallback(() => {
    try {
      sessionStorage.removeItem(DOMAIN_SESSION_KEY);
    } catch {
      // Replay remains available for this mounted app even without session storage.
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    setHeroReady(false);
    setShowDomain(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <MangaThreeStage />
      </Suspense>
      <EditorialCursor />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              showDomain={showDomain}
              heroReady={heroReady}
              onRevealStart={handleDomainRevealStart}
              onDomainComplete={handleDomainComplete}
              onReplayDomain={handleReplayDomain}
            />
          }
        />
        <Route
          path="/about"
          element={
            <Navigate to="/" state={{ scrollTo: "about" }} replace />
          }
        />
        <Route path="/projects/:slug" element={<ProjectDossier />} />
        <Route
          path="/projects"
          element={
            <Navigate to="/" state={{ scrollTo: "projects" }} replace />
          }
        />
      </Routes>
    </MotionConfig>
  );
}

export default App;
