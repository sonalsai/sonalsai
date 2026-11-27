import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import HeroSection from "./modules/HeroSection/HeroSection";
import Skills from "./modules/Skills/Skills";
import Projects from "./modules/Projects/Projects";
import AboutSection from "./modules/AboutSection/AboutSection";
import ProjectDossier from "./modules/ProjectDossier/ProjectDossier";
import MangaChapterSpine from "./components/MangaChapterSpine/MangaChapterSpine";
import DomainExpansion from "./components/DomainExpansion/DomainExpansion";
import Footer from "./components/Footer/Footer";
import { scrollToSection } from "./utils/scrollToSection";
import { useDocumentMeta } from "./hooks/useDocumentMeta";

const DOMAIN_SESSION_KEY = "sonalsai-domain-intro-seen";

const LandingPage = ({ showDomain, onDomainComplete, onReplayDomain }) => {
  const location = useLocation();

  useDocumentMeta({
    title: "Sonal Sai — Full Stack Software Engineer",
    description:
      "Full-stack software engineer building scalable React 19, TypeScript, Python, and real-time web applications alongside DevSecOps and Android projects.",
    path: "/",
  });

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        scrollToSection(location.state.scrollTo);
      }, 100);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      {showDomain && <DomainExpansion onComplete={onDomainComplete} />}
      <MangaChapterSpine ready={!showDomain} />
      <main role="main">
        <HeroSection heroReady={!showDomain} onReplayDomain={onReplayDomain} />
        <AboutSection />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  );
};

LandingPage.propTypes = {
  showDomain: PropTypes.bool.isRequired,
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDomainComplete = useCallback(() => {
    try {
      sessionStorage.setItem(DOMAIN_SESSION_KEY, "true");
    } catch {
      // Session storage can be unavailable in private or restricted contexts.
    }
    setShowDomain(false);
  }, []);

  const handleReplayDomain = useCallback(() => {
    try {
      sessionStorage.removeItem(DOMAIN_SESSION_KEY);
    } catch {
      // Replay remains available for this mounted app even without session storage.
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    setShowDomain(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              showDomain={showDomain}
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
