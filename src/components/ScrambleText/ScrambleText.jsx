import { useEffect, useState, useRef, useCallback } from "react";
import PropTypes from "prop-types";
import { prefersReducedMotion } from "../../utils/mangaMotion";

const KATAKANA_GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";

/**
 * Decodes Japanese katakana glyphs into the target string on mount or hover.
 */
const ScrambleText = ({
  text,
  className = "",
  speed = 28,
  scrambleOnHover = false,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef(null);

  const runScramble = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplayText(text);
      return;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    let iteration = 0;
    timerRef.current = setInterval(() => {
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " " || char === "—" || char === "/") return char;
          if (index < iteration) return text[index];
          return KATAKANA_GLYPHS[
            Math.floor(Math.random() * KATAKANA_GLYPHS.length)
          ];
        })
        .join("");

      setDisplayText(next);
      iteration += 0.45;

      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplayText(text);
      }
    }, speed);
  }, [text, speed]);

  useEffect(() => {
    runScramble();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [runScramble]);

  return (
    <span
      className={className}
      onMouseEnter={scrambleOnHover ? runScramble : undefined}
      aria-label={text}
    >
      {displayText}
    </span>
  );
};

ScrambleText.propTypes = {
  text: PropTypes.string.isRequired,
  className: PropTypes.string,
  speed: PropTypes.number,
  scrambleOnHover: PropTypes.bool,
};

export default ScrambleText;
