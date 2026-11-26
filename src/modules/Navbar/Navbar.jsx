import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import styles from "./Navbar.module.scss";
import profileImg from "../../assets/sonalsai.jpeg";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { BsArrowUpRight } from "react-icons/bs";
import { scrollToSection as scrollToSectionUtil } from "../../utils/scrollToSection";
import { AUTHOR_EMAIL } from "../../constants/data";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.16;
      setScrolled(window.scrollY > threshold);

      const sections = ["hero", "about", "skills", "projects"];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (location.pathname === "/") {
      scrollToSectionUtil(id, () => setSidebarOpen(false));
    } else {
      setSidebarOpen(false);
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const handleContact = () => {
    setSidebarOpen(false);
    window.location.href = `mailto:${AUTHOR_EMAIL}`;
  };

  const renderControls = () => (
    <>
      <div className={styles.links}>
        {navLinks.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className={`${styles.link} ${
              location.pathname === "/" && activeSection === item.id
                ? styles.active
                : ""
            }`}
          >
            {item.label}
          </button>
        ))}
        <Link
          to="/about"
          className={`${styles.link} ${
            location.pathname === "/about" ? styles.active : ""
          }`}
        >
          Story Arc
        </Link>
      </div>

      <button type="button" className={styles.cta} onClick={handleContact}>
        <span>Let&apos;s Talk</span>
        <BsArrowUpRight />
      </button>

      <button
        type="button"
        className={styles.hamburger}
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        <HiMenuAlt3 />
      </button>
    </>
  );

  return (
    <>
      {/* Initial Full-Width Manga Top Bar */}
      <nav
        className={`${styles.navbar} ${styles.initial} ${
          scrolled ? styles.hidden : ""
        } ${location.pathname === "/about" ? styles.nightBar : ""}`}
      >
        <div className={styles.container}>
          <button
            type="button"
            className={styles.logoWrapper}
            onClick={() => scrollToSection("hero")}
          >
            <span className={styles.logoText}>SONAL SAI</span>
          </button>

          {renderControls()}
        </div>
      </nav>

      {/* Scrolled Floating Manga Pill with subtle SVG Liquid-Glass aura */}
      <nav
        className={`${styles.navbar} ${styles.pill} ${
          scrolled ? styles.visible : ""
        }`}
      >
        <div className={styles.liquidAura} aria-hidden="true" />
        <div className={styles.container}>
          <button
            type="button"
            className={styles.logoWrapper}
            onClick={() => scrollToSection("hero")}
            aria-label="Back to top"
          >
            <img
              src={profileImg}
              alt="Sonal Sai"
              className={styles.navProfile}
            />
          </button>

          {renderControls()}
        </div>
      </nav>

      {/* Mobile Manga Drawer */}
      <div className={`${styles.sidebar} ${sidebarOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.profileWrapper}>
            <img
              src={profileImg}
              alt="Sonal Sai"
              className={styles.sidebarProfile}
            />
            <div className={styles.profileInfo}>
              <span className={styles.sidebarName}>SONAL SAI</span>
              <span className={styles.sidebarTitle}>
                Software Engineer • Full Stack
              </span>
            </div>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <HiX />
          </button>
        </div>

        <div className={styles.sidebarContent}>
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className={styles.sidebarLink}
          >
            {"01 // Home"}
          </button>
          {navLinks.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={styles.sidebarLink}
            >
              {`0${idx + 2} // ${item.label}`}
            </button>
          ))}
          <Link
            to="/about"
            onClick={() => setSidebarOpen(false)}
            className={styles.sidebarLink}
          >
            {"05 // Story Arc"}
          </Link>
          <button
            type="button"
            className={styles.sidebarCta}
            onClick={handleContact}
          >
            Let&apos;s Talk
          </button>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
