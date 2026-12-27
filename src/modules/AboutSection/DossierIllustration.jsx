import PropTypes from "prop-types";
import styles from "./AboutSection.module.scss";

/**
 * Custom black, cream, and crimson manga character workstation illustration
 * with diagonal screentone shading, speedlines, and HUD terminal annotations.
 */
export const ExperienceIllustration = () => (
  <svg
    className={styles.expSvg}
    viewBox="0 0 340 360"
    role="img"
    aria-label="Black and white manga character illustration of a full-stack engineer at a workstation"
  >
    <defs>
      <pattern id="exp-screentone" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1.6" cy="1.6" r="1.05" fill="rgba(243, 235, 221, 0.16)" />
        <circle cx="4.6" cy="4.6" r="0.8" fill="rgba(243, 235, 221, 0.1)" />
      </pattern>
      <pattern
        id="exp-crosshatch"
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(34)"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="8"
          stroke="rgba(243, 235, 221, 0.12)"
          strokeWidth="1.2"
        />
      </pattern>
    </defs>

    {/* Background parallax layer: dynamic speedlines, architectural workstation frames & screentone */}
    <g data-scene-parallax="back">
      <rect x="20" y="22" width="300" height="316" fill="url(#exp-screentone)" opacity="0.55" />

      {/* Radial shonen speedlines focused behind the character */}
      <g className={styles.sceneSpeedlines}>
        <path d="M18 32L126 118M12 88L116 146M298 18L228 96M326 62L244 128M330 124L254 156M24 190L110 182" />
      </g>

      {/* Dual code monitor frames behind silhouette */}
      <g className={styles.sceneBack}>
        <path d="M26 52h112v74H26z" />
        <path d="M34 61h96v54H34z" />
        <path d="M44 74h44m-44 11h68m-68 11h52m-52 11h30" />
        <path d="M214 38h104v78H214z" />
        <path d="M223 47h86v58h-86z" />
        <path d="M233 61h42m-42 11h62m-62 11h48m-48 11h24" />
        <path d="M18 286h304M42 302h256" />
      </g>
    </g>

    {/* Foreground hero layer: crisp monochrome ink engineer figure & keyboard deck */}
    <g data-scene-parallax="front">
      {/* Jacket torso + crosshatch ink fold shadows */}
      <path
        className={styles.sceneInkSolid}
        d="M84 282c8-56 28-92 64-106l42 14 42-14c36 14 54 48 60 106z"
      />
      <path
        d="M96 278c10-42 26-70 50-86l-4 86zm146-86c22 16 36 44 44 86h-42z"
        fill="url(#exp-crosshatch)"
      />
      <path
        className={styles.sceneInk}
        d="M84 282c8-56 28-92 64-106M232 176c36 14 54 48 60 106M148 176l42 36 42-36M168 192l22 72 22-72"
      />
      {/* Jacket collar & neck shadow */}
      <path className={styles.sceneInkSolid} d="M156 154h68v34l-34 26-34-26z" />
      <path className={styles.sceneInk} d="M156 154v28l34 28 34-28v-28" />

      {/* Manga face & sharp jawline contour */}
      <path
        className={styles.sceneFigure}
        d="M150 112c0-30 16-48 42-48s42 18 42 48c0 16-6 31-16 42l-26 15-26-15c-10-11-16-26-16-42z"
      />
      <path
        d="M153 116c3 18 14 34 39 46v-44z"
        fill="url(#exp-screentone)"
        opacity="0.92"
      />

      {/* Expressive hair spikes in heavy manga ink */}
      <path
        className={styles.sceneHair}
        d="M142 108c-10-16-8-38 8-54l12 10c4-20 18-34 40-36l-4 18c18-12 34-10 48 4l-14 14c16 4 24 16 24 34l-16-4c2 12-4 22-14 28l-8-26-10 18-12-20-16 18-10-18-14 16-8-14z"
      />

      {/* Focused brow, expressive anime eyes inside rectangular lens frames & crisp nose/mouth */}
      <path
        className={styles.sceneFace}
        d="M160 105h24v12h-24zm38 0h24v12h-24zm-14 4h14M159 97l23 4m16 0 23-4M167 111h9m29 0h9M189 124l3 10-5 2M180 144l12-2 10 1"
      />

      {/* Lower foreground workstation deck & hands */}
      <path
        className={styles.sceneInkSolid}
        d="M52 282h252l22 48H32z"
      />
      <path
        className={styles.sceneInk}
        d="M52 282h252l22 48H32zM94 294h142l12 22H82zM108 302h116M100 309h130M262 294h28v22h-28z"
      />
    </g>

    {/* Crimson tactical annotations, glasses glint & code reticle */}
    <g className={styles.sceneRed}>
      <path d="M22 30h46M22 30v26M318 330h-46m46 0v-26" />
      <path d="M204 110l12 4" />
      <circle cx="290" cy="68" r="14" />
      <path d="M283 68h14m-7-7v14M44 107h18" />
    </g>
  </svg>
);

/**
 * Custom asymmetric SVG map of Kerala coastlines, Western Ghats ridges,
 * Thrissur -> Trivandrum vector route, crimson markers, and Japanese notes.
 */
export const KeralaMapIllustration = () => (
  <svg
    className={styles.mapSvg}
    viewBox="0 0 380 340"
    role="img"
    aria-label="Stylized manga map of Kerala coastline showing Thrissur and Trivandrum markers"
  >
    <defs>
      <pattern id="kerala-land-tone" width="5" height="5" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.95" fill="rgba(243, 235, 221, 0.22)" />
      </pattern>
      <pattern id="arabian-sea-wave" width="28" height="12" patternUnits="userSpaceOnUse">
        <path
          d="M0 6c7-3 14-3 21 0s14 3 21 0"
          fill="none"
          stroke="rgba(243, 235, 221, 0.14)"
          strokeWidth="1"
        />
      </pattern>
    </defs>

    {/* Coordinate chart grid + Arabian sea contour tint */}
    <g data-scene-parallax="back">
      <rect x="24" y="24" width="165" height="292" fill="url(#arabian-sea-wave)" opacity="0.6" />
      <g className={styles.sceneGrid}>
        <path d="M90 18v304M180 18v304M270 18v304M22 86h336M22 172h336M22 258h336" />
      </g>

      {/* Western Ghats elevation ridge lines & minimalist backwater palm curves positioned clear of labels */}
      <g className={styles.sceneBack}>
        <path d="M258 58c14 12 22 24 28 40M272 132c14 10 24 24 28 38M282 178c14 10 24 22 28 36" />
        <path d="M316 154v56m-3-44c-15-5-24-15-24-28 14 2 24 10 28 22m1-4c4-16 14-26 30-28-2 15-10 25-28 32" opacity="0.45" />
        <path d="M58 134c20 4 34 12 44 24M46 160c22 3 36 10 48 22" />
      </g>
    </g>

    {/* Kerala slender landmass silhouette + screentone fill + ink border */}
    <g data-scene-parallax="front">
      <path
        d="M144 30c-10 24-6 48 12 72 16 22 20 44 18 68-2 26 8 48 26 68 18 20 34 42 46 66l26-10c-8-28-14-56-24-82-12-28-10-56-2-84 8-26-4-54-24-76-22-18-50-24-78-22z"
        fill="url(#kerala-land-tone)"
      />
      <path
        className={styles.sceneInk}
        d="M144 30c-10 24-6 48 12 72 16 22 20 44 18 68-2 26 8 48 26 68 18 20 34 42 46 66l26-10c-8-28-14-56-24-82-12-28-10-56-2-84 8-26-4-54-24-76-22-18-50-24-78-22z"
      />
      {/* Backwaters / Periyar river interior stroke */}
      <path className={styles.sceneBack} d="M180 122c14 14 18 32 12 50M194 188c14 12 22 28 24 44" />
    </g>

    {/* Crimson vector flight/rail arc, location markers & Japanese cartography labels */}
    <g className={styles.sceneRed}>
      {/* Vector arc from Thrissur to Trivandrum */}
      <path
        className={styles.mapRouteArc}
        d="M184 120c28 32 42 84 62 146"
      />
      {/* Thrissur pin */}
      <circle cx="184" cy="120" r="11" />
      <circle cx="184" cy="120" r="3.5" className={styles.sceneRedFill} />
      <path d="M196 116l46-16h94" />

      {/* Trivandrum pin */}
      <circle cx="246" cy="266" r="11" />
      <circle cx="246" cy="266" r="3.5" className={styles.sceneRedFill} />
      <path d="M256 260l28-16h72" />

      {/* Minimal North Compass positioned clear of chapter number */}
      <path d="M294 34v24m-5-17 5-7 5 7" />
    </g>

    {/* Map micro-typography rendered inside SVG so coordinates align to pins accurately */}
    <g className={styles.mapSvgText}>
      <text x="246" y="93">出身 // THRISSUR</text>
      <text x="246" y="109" className={styles.mapCoordText}>10.52° N · 76.21° E</text>
      <text x="278" y="238">稼働 // TRIVANDRUM</text>
      <text x="278" y="253" className={styles.mapCoordText}>08.52° N · 76.93° E</text>
      <text x="280" y="34" className={styles.mapCompassText}>N</text>
      <text x="166" y="22" className={styles.mapCompassText}>ケララ州 // IND</text>
    </g>
  </svg>
);

/**
 * Technical blueprint drafting lines + stacked engineering books behind Education panel.
 */
export const EducationBlueprintIllustration = () => (
  <svg
    className={styles.blueprintSvg}
    viewBox="0 0 380 260"
    role="img"
    aria-label="Technical blueprint grid, protractor arcs, and engineering volumes"
  >
    <g data-scene-parallax="back" className={styles.sceneGrid}>
      <path d="M20 34h340M20 74h340M20 114h340M20 154h340" />
      <path d="M64 16v148M144 16v148M224 16v148M304 16v148" />
    </g>

    <g data-scene-parallax="front" className={styles.sceneBack}>
      {/* Protractor / compass geometry elevated above the timeline rail */}
      <circle cx="294" cy="96" r="58" strokeDasharray="5 5" />
      <circle cx="294" cy="96" r="34" />
      <path d="M224 96h136M294 26v136M252 54l84 84" />

      {/* Stacked engineering manuals neatly tucked in mid-right blueprint zone */}
      <path className={styles.sceneInk} d="M254 146h92v13h-92zM264 133h86v13h-86z" />
      <path d="M266 152h52M274 139h44" />
    </g>

    <g className={styles.sceneRed}>
      <path d="M294 38l7 8h-14z" className={styles.sceneRedFill} />
      <path d="M254 96a40 40 0 0 1 40-40" />
      <path d="M256 164h96" />
    </g>
  </svg>
);

/**
 * Hexagonal manga diploma achievement seal insignia for Panel 04.
 */
export const DiplomaSealInsignia = () => (
  <svg
    className={styles.sealSvg}
    viewBox="0 0 120 120"
    role="img"
    aria-label="Engineering Diploma achievement insignia"
  >
    <polygon
      className={styles.sceneRed}
      points="60,8 105,34 105,86 60,112 15,86 15,34"
    />
    <polygon
      className={styles.sceneBack}
      points="60,17 97,39 97,81 60,103 23,81 23,39"
    />
    <circle cx="60" cy="60" r="28" className={styles.sceneRed} strokeDasharray="4 3" />
    <path
      className={styles.sceneInk}
      d="M44 52h32M48 60h24M44 68h32M60 40v40"
    />
    <g className={styles.sealTextGroup}>
      <text x="60" y="34">工学証</text>
      <text x="60" y="95">2024 // MTI</text>
    </g>
  </svg>
);

/**
 * Custom compact manga vector insignias mapped per creation archive project.
 */
export const ProjectArchiveInsignia = ({ projectId }) => {
  if (projectId === "devlab" || projectId === "devdesk") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="4" y="6" width="28" height="24" className={styles.sceneBack} />
        <path className={styles.sceneRed} d="M10 15l5 4-5 4" />
        <path className={styles.sceneInk} d="M18 23h8" />
      </svg>
    );
  }
  if (projectId === "swiftdrop" || projectId === "swiftdrop-web") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <polygon points="18,4 32,18 18,32 4,18" className={styles.sceneBack} />
        <path className={styles.sceneRed} d="M12 15h12l-4-4M24 21H12l4 4" />
      </svg>
    );
  }
  if (projectId === "xlernz") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="13" className={styles.sceneBack} />
        <circle cx="18" cy="18" r="7" className={styles.sceneRed} />
        <circle cx="18" cy="18" r="2.2" className={styles.sceneRedFill} />
      </svg>
    );
  }
  if (projectId === "gamehub") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <path className={styles.sceneBack} d="M8 12h20l3 13h-6l-4-4h-6l-4 4H5z" />
        <path className={styles.sceneRed} d="M11 16h7m-3.5-3.5v7M24 15h.1m3.2 3h.1" />
      </svg>
    );
  }
  if (projectId === "gitquest") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <path className={styles.sceneBack} d="M11 8v20M11 18c0-6 14-4 14-10" />
        <circle cx="11" cy="9" r="3" className={styles.sceneRed} />
        <circle cx="11" cy="27" r="3" className={styles.sceneInk} />
        <circle cx="25" cy="9" r="3" className={styles.sceneRed} />
      </svg>
    );
  }
  if (projectId === "mangamojo") {
    return (
      <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
        <path className={styles.sceneInk} d="M6 6h11v24H6zM19 6h11v13H19zM19 22h11v8H19z" />
        <path className={styles.sceneRed} d="M8 26l20-16" />
      </svg>
    );
  }
  return (
    <svg className={styles.insigniaSvg} viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="13" className={styles.sceneBack} />
      <path className={styles.sceneRed} d="M10 18v4m4-9v14m4-17v20m4-14v8m4-5v2" />
    </svg>
  );
};

ProjectArchiveInsignia.propTypes = {
  projectId: PropTypes.string.isRequired,
};
