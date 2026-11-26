import { useRef } from "react";
import PropTypes from "prop-types";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./MangaPanel.module.scss";
import { inkSpring, viewportOnce } from "../../utils/mangaMotion";

const WIPE_ORIGINS = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  top: "inset(0 0 100% 0)",
  bottom: "inset(100% 0 0 0)",
};

/**
 * Scroll-driven animated manga comic panel with directional wipe reveal,
 * optional SFX callout, chapter narration tag, and subtle scroll parallax.
 */
const MangaPanel = ({
  children,
  wipeFrom = "bottom",
  sfx = "",
  narration = "",
  variant = "paper",
  delay = 0,
  parallax = false,
  className = "",
}) => {
  const panelRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <motion.div
      ref={panelRef}
      className={`${styles.panel} ${styles[variant]} ${className}`}
      initial={{
        opacity: 0,
        clipPath: WIPE_ORIGINS[wipeFrom] || WIPE_ORIGINS.bottom,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        clipPath: "inset(0 0 0 0)",
        y: 0,
      }}
      viewport={viewportOnce}
      transition={{ ...inkSpring, delay }}
    >
      {narration && <div className={styles.narrationBox}>{narration}</div>}
      {sfx && (
        <motion.span
          className={styles.sfxBadge}
          initial={{ scale: 1.5, opacity: 0, rotate: -14 }}
          whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
          viewport={viewportOnce}
          transition={{ type: "spring", stiffness: 420, damping: 18, delay: delay + 0.14 }}
          aria-hidden="true"
        >
          {sfx}
        </motion.span>
      )}
      <motion.div
        className={styles.inner}
        style={parallax ? { y: yParallax } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

MangaPanel.propTypes = {
  children: PropTypes.node.isRequired,
  wipeFrom: PropTypes.oneOf(["left", "right", "top", "bottom"]),
  sfx: PropTypes.string,
  narration: PropTypes.string,
  variant: PropTypes.oneOf(["paper", "night", "crimson"]),
  delay: PropTypes.number,
  parallax: PropTypes.bool,
  className: PropTypes.string,
};

export default MangaPanel;
