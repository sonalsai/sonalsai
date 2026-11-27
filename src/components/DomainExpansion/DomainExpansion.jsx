import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { createTimeline, stagger } from "animejs";
import styles from "./DomainExpansion.module.scss";
import { prefersReducedMotion } from "../../utils/mangaMotion";

const EXIT_MS = 650;
const HARD_TIMEOUT_MS = 6200;

const WHEEL_OUTER_SRC = "/domain-wheel-outer.png";
const WHEEL_SPOKES_SRC = "/domain-wheel-spokes.png";
const WHEEL_HUB_SRC = "/domain-wheel-hub.png";
const HANDS_VIDEO_SRC = "/domain-hands.mp4";

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  attribute vec2 a_uv;
  varying vec2 v_uv;
  void main() {
    v_uv = a_uv;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform vec2 u_texel;
  varying vec2 v_uv;

  vec4 sampleDespilled(vec2 uv) {
    vec4 tex = texture2D(u_tex, uv);
    float maxRB = max(tex.r, tex.b);
    float greenExcess = tex.g - maxRB;

    float alpha = 1.0 - smoothstep(0.04, 0.14, greenExcess);
    float cleanG = min(tex.g, maxRB);
    vec3 cleanRGB = vec3(tex.r, cleanG, tex.b);
    float lum = dot(cleanRGB, vec3(0.299, 0.587, 0.114));
    float cel = smoothstep(0.06, 0.94, lum);
    vec3 mono = mix(cleanRGB, vec3(mix(lum, cel, 0.35)), 0.88);
    return vec4(mono, alpha);
  }

  void main() {
    vec4 c = sampleDespilled(v_uv);
    if (c.a <= 0.005) {
      discard;
    }

    vec4 n = sampleDespilled(v_uv + vec2(0.0, -u_texel.y));
    vec4 s = sampleDespilled(v_uv + vec2(0.0,  u_texel.y));
    vec4 e = sampleDespilled(v_uv + vec2( u_texel.x, 0.0));
    vec4 w = sampleDespilled(v_uv + vec2(-u_texel.x, 0.0));

    float wSum = n.a + s.a + e.a + w.a;
    vec3 blur = wSum > 0.01
      ? (n.rgb * n.a + s.rgb * s.a + e.rgb * e.a + w.rgb * w.a) / wSum
      : c.rgb;
    vec3 sharp = clamp(c.rgb + (c.rgb - blur) * 0.65, 0.0, 1.0);
    float edgeAlpha = clamp(c.a * 1.12 - 0.04, 0.0, 1.0);

    gl_FragColor = vec4(sharp * edgeAlpha, edgeAlpha);
  }
`;

// Restrained crimson embers and micro-sparks
const RED_SPARKS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${18 + ((i * 61) % 64)}%`,
  delay: `${(i * 0.22) % 1.8}s`,
  duration: `${1.9 + (i % 4) * 0.45}s`,
  size: i % 3 === 0 ? 5 : 3,
  bright: i % 3 === 0,
}));

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

/**
 * Full-screen Jujutsu Kaisen-inspired Domain Expansion opening sequence with
 * isolated transform containers for concentric wheel layers, green-screen-free
 * hand video playback, subtle red energy rings, and engulfing exit transition.
 */
const DomainExpansion = ({ onComplete }) => {
  const rootRef = useRef(null);
  const wheelOuterRef = useRef(null);
  const wheelSpokesRef = useRef(null);
  const wheelHubRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const introTimelineRef = useRef(null);
  const activationTimelineRef = useRef(null);
  const exitTimelineRef = useRef(null);
  const finished = useRef(false);
  const previousOverflow = useRef("");
  const wheelSpeedTargetRef = useRef(1);

  const [appReady, setAppReady] = useState(false);
  const [handsLocked, setHandsLocked] = useState(false);
  const [sequenceComplete, setSequenceComplete] = useState(false);

  // Preload wheel layers & hero portrait; enforce non-blocking hard timeout
  useEffect(() => {
    let active = true;
    const waitForImage = (src) => {
      const image = new Image();
      image.src = src;
      return image.decode
        ? image.decode().catch(() => undefined)
        : new Promise((resolve) => {
            image.onload = resolve;
            image.onerror = resolve;
          });
    };

    Promise.all([
      document.fonts?.ready?.catch(() => undefined) || Promise.resolve(),
      waitForImage(WHEEL_OUTER_SRC),
      waitForImage(WHEEL_SPOKES_SRC),
      waitForImage(WHEEL_HUB_SRC),
      waitForImage("/hero-portrait.jpg"),
    ]).then(() => {
      if (active) setAppReady(true);
    });

    const failSafe = setTimeout(() => {
      if (active) {
        setAppReady(true);
        setHandsLocked(true);
        setSequenceComplete(true);
      }
    }, HARD_TIMEOUT_MS);

    return () => {
      active = false;
      clearTimeout(failSafe);
    };
  }, []);

  // Independent smooth GPU rotation of concentric wheel layers around exact center
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let outerDeg = 0;
    let spokesDeg = 0;
    let hubDeg = 0;
    let speedMultiplier = 1;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      const elapsedSec = (now - startTime) / 1000;
      lastTime = now;

      // Subtle continuous buildup before final acceleration target
      const subtleRamp = 1 + Math.min(0.65, elapsedSec * 0.3);
      const desired = Math.max(subtleRamp, wheelSpeedTargetRef.current);
      speedMultiplier += (desired - speedMultiplier) * Math.min(1, dt * 4.2);

      // Secondary slower rotation on outer circular elements; main smooth rotation on spokes & hub
      spokesDeg = (spokesDeg + 11.5 * speedMultiplier * dt) % 360;
      outerDeg = (outerDeg - 5.2 * speedMultiplier * dt) % 360;
      hubDeg = (hubDeg + 16 * speedMultiplier * dt) % 360;

      if (wheelOuterRef.current) {
        wheelOuterRef.current.style.transform = `translate3d(0, 0, 0) rotate(${outerDeg.toFixed(3)}deg)`;
      }
      if (wheelSpokesRef.current) {
        wheelSpokesRef.current.style.transform = `translate3d(0, 0, 0) rotate(${spokesDeg.toFixed(3)}deg)`;
      }
      if (wheelHubRef.current) {
        wheelHubRef.current.style.transform = `translate3d(0, 0, 0) rotate(${hubDeg.toFixed(3)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Opening appearance: backdrop, radial rays, sparks, wheel fade-in, outer red energy ring & typography
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const prevOverflow = document.body.style.overflow;
    previousOverflow.current = prevOverflow;
    document.body.style.overflow = "hidden";

    const root = rootRef.current;
    const introTl = createTimeline({ defaults: { ease: "outExpo" } });
    introTimelineRef.current = introTl;

    introTl
      .add(root?.querySelector(".speed-field"), { opacity: [0, 0.42], duration: 750 }, 0)
      .add(
        root?.querySelector(".ember-field"),
        {
          opacity: [0, 0.65],
          duration: 850,
          onComplete: () => root?.classList.add(styles.emberLive),
        },
        0
      )
      .add(root?.querySelector(".wheel-outer-fade"), { opacity: [0, 1], scale: [0.9, 1], duration: 850 }, 60)
      .add(root?.querySelector(".wheel-spokes-fade"), { opacity: [0, 1], scale: [0.84, 1], duration: 850 }, 110)
      .add(root?.querySelector(".wheel-hub-fade"), { opacity: [0, 1], scale: [0.76, 1], duration: 750 }, 160)
      .add(
        root?.querySelector(".outer-energy-ring"),
        {
          opacity: [0, 0.56],
          scale: [0.9, 1],
          duration: 950,
          onComplete: () => root?.classList.add(styles.ringLive),
        },
        120
      )
      .add(root?.querySelector(".title-left"), { opacity: [0, 1], translateX: ["-28vw", 0], duration: 560 }, 220)
      .add(root?.querySelector(".title-right"), { opacity: [0, 1], translateX: ["28vw", 0], duration: 560 }, 220)
      .add(
        root?.querySelectorAll(".domain-title-part"),
        { opacity: [0, 1], y: [14, 0], duration: 460, delay: stagger(70) },
        240
      );

    return () => {
      introTl.cancel();
      introTimelineRef.current = null;
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Independent hand-video WebGL renderer (zero wheel movement inherited)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      const fallback = setTimeout(() => setHandsLocked(true), 1850);
      return () => clearTimeout(fallback);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      const fallback = setTimeout(() => setHandsLocked(true), 1850);
      return () => clearTimeout(fallback);
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const uMin = 78 / 689;
    const uMax = 598 / 689;
    const vTop = 270 / 870;
    const vBot = 750 / 870;

    const quad = new Float32Array([
      -1, -1, uMin, vBot,
       1, -1, uMax, vBot,
      -1,  1, uMin, vTop,
       1,  1, uMax, vTop,
    ]);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "a_pos");
    const uvLoc = gl.getAttribLocation(program, "a_uv");
    gl.enableVertexAttribArray(posLoc);
    gl.enableVertexAttribArray(uvLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 16, 8);

    const texelLoc = gl.getUniformLocation(program, "u_texel");
    if (texelLoc) {
      gl.uniform2f(texelLoc, 1.0 / 689.0, 1.0 / 870.0);
    }

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);

    let rafId = 0;
    let lockedSent = false;
    let started = false;
    let uploadedEndedFrame = false;

    const triggerLock = () => {
      if (lockedSent) return;
      lockedSent = true;
      setHandsLocked(true);
    };

    const drawFrame = () => {
      if (video.readyState >= 2 && (!video.ended || !uploadedEndedFrame)) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (video.ended) {
          uploadedEndedFrame = true;
        }
      }

      if (!lockedSent && (video.ended || video.currentTime >= 1.78)) {
        triggerLock();
      }

      if (!uploadedEndedFrame) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const startPlayback = () => {
      if (started) return;
      started = true;
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          video.currentTime = 1.9;
          setTimeout(triggerLock, 400);
        });
      }
    };

    video.addEventListener("loadeddata", startPlayback);
    video.addEventListener("ended", triggerLock);
    if (video.readyState >= 2) {
      startPlayback();
    }

    const lockFallback = setTimeout(triggerLock, 2600);
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(lockFallback);
      video.removeEventListener("loadeddata", startPlayback);
      video.removeEventListener("ended", triggerLock);
      video.pause();
      gl.deleteTexture(texture);
      gl.deleteBuffer(vbo);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Subtle hand lock impact -> radial red pulse -> brief wheel acceleration + outer energy ring expansion -> red/black engulfing transition
  useEffect(() => {
    if (!handsLocked || prefersReducedMotion()) return undefined;

    const root = rootRef.current;
    // Pause breathing keyframe before animating final outer-ring expansion directly
    root?.classList.remove(styles.ringLive);

    const tl = createTimeline({
      defaults: { ease: "outExpo" },
      onComplete: () => setSequenceComplete(true),
    });
    activationTimelineRef.current = tl;

    // 1. Subtle impact exclusively on handsContainer + brief radial pulse from energyContainer
    tl.add(
      root?.querySelector(".hands-impact-layer"),
      { scale: [1, 1.04, 0.992, 1], duration: 240, ease: "outCubic" },
      0
    )
      .add(root?.querySelector(".impact-flash"), { opacity: [0, 0.55, 0], duration: 150 }, 0)
      .add(
        root?.querySelector(".join-pulse-ring"),
        { opacity: [0.85, 0], scale: [0.65, 1.85], duration: 540, ease: "outCubic" },
        0
      )
      .add(
        root?.querySelector(".cursed-aura"),
        {
          opacity: [0.22, 0.85],
          scale: [0.9, 1.15],
          duration: 520,
          onComplete: () => root?.classList.add(styles.auraLive),
        },
        0
      )
      .add(
        root?.querySelector(".outer-energy-ring"),
        { opacity: [0.56, 0.92, 0.72], scale: [1, 1.07, 1.02], duration: 380, ease: "outQuad" },
        0
      )
      // 2. Domain activation: brief wheel acceleration, boost red sparks & expand outer energy ring beyond viewport
      .add(
        root?.querySelector(".ember-field"),
        {
          opacity: [0.65, 1],
          duration: 400,
          onBegin: () => {
            wheelSpeedTargetRef.current = 12;
          },
        },
        420
      )
      .add(root?.querySelector(".speed-field"), { opacity: [0.42, 0.92], scale: [1, 1.1], duration: 700 }, 420)
      .add(
        root?.querySelector(".outer-energy-ring"),
        { scale: [1.02, 5.2], opacity: [0.9, 0], duration: 920, ease: "inOutCubic" },
        450
      )
      .add(
        root?.querySelector(".expand-energy-ring"),
        { opacity: [0.9, 0], scale: [0.35, 4.4], duration: 960, ease: "outCubic" },
        480
      )
      .add(
        root?.querySelector(".wheel-scale-wrap"),
        { scale: [1, 1.32], duration: 850, ease: "inCubic" },
        480
      )
      // 3. Cinematic red-and-black engulfing domain transition
      .add(
        root?.querySelector(".domain-wash"),
        {
          opacity: [0, 1],
          clipPath: ["circle(0% at 50% 50%)", "circle(150% at 50% 50%)"],
          duration: 620,
          ease: "inOutCubic",
        },
        880
      );

    return () => {
      tl.cancel();
      activationTimelineRef.current = null;
    };
  }, [handsLocked]);

  // Smooth portal reveal into homepage
  useEffect(() => {
    const reduceMotion = prefersReducedMotion();
    if ((!sequenceComplete && !reduceMotion) || !appReady || finished.current) {
      return undefined;
    }

    if (reduceMotion) {
      finished.current = true;
      onComplete();
      return undefined;
    }

    const root = rootRef.current;
    if (!root) return undefined;

    root.classList.add(styles.portalReveal);
    const radius = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) * 1.12);
    const exitTimeline = createTimeline({
      defaults: { ease: "inOutSine" },
      onComplete: () => {
        if (finished.current) return;
        finished.current = true;
        document.body.style.overflow = previousOverflow.current;
        onComplete();
      },
    });
    exitTimelineRef.current = exitTimeline;
    exitTimeline.add(root, {
      "--domain-portal-radius": ["0px", `${radius}px`],
      duration: EXIT_MS,
    });

    return () => {
      exitTimeline.cancel();
      exitTimelineRef.current = null;
    };
  }, [sequenceComplete, appReady, onComplete]);

  const handleSkip = () => {
    introTimelineRef.current?.cancel();
    activationTimelineRef.current?.pause();
    exitTimelineRef.current?.cancel();
    videoRef.current?.pause();
    if (finished.current) return;
    finished.current = true;
    document.body.style.overflow = previousOverflow.current;
    onComplete();
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.overlay} ${prefersReducedMotion() ? styles.reducedMotion : ""}`}
      role="dialog"
      aria-label="Domain Expansion Intro"
    >
      <div className={styles.curtain} aria-hidden="true" />
      <div className={`${styles.speedField} speed-field`} aria-hidden="true" />
      <div className={`${styles.cursedAura} cursed-aura`} aria-hidden="true" />

      <video
        ref={videoRef}
        src={HANDS_VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        className={styles.hiddenSourceVideo}
        aria-hidden="true"
      />

      {/* Restrained red particles & sparks */}
      <div className={`${styles.emberField} ember-field`} aria-hidden="true">
        {RED_SPARKS.map((spark) => (
          <span
            key={spark.id}
            className={`${styles.ember} ${spark.bright ? styles.emberBrightRed : styles.emberDeepRed}`}
            style={{
              left: spark.left,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              animationDelay: spark.delay,
              animationDuration: spark.duration,
            }}
          />
        ))}
      </div>

      <div className={`${styles.impactFlash} impact-flash`} aria-hidden="true" />

      <div className={styles.centerStage}>
        <div className={`${styles.kanjiBadge} domain-title-part`}>
          領域展開 • RYŌIKI TENKAI
        </div>

        {/* Layout-only stage housing 3 isolated sibling transform containers */}
        <div className={styles.ritualStage}>
          {/* 1. Independent Energy Transform Container */}
          <div className={styles.energyContainer} aria-hidden="true">
            <div className={`${styles.outerEnergyRing} outer-energy-ring`} />
            <div className={`${styles.joinPulseRing} join-pulse-ring`} />
          </div>

          {/* 2. Independent Wheel Transform Container */}
          <div className={styles.wheelContainer} aria-hidden="true">
            <div className={`${styles.wheelScaleWrap} wheel-scale-wrap`}>
              <div className={`${styles.wheelFade} wheel-outer-fade`}>
                <img
                  ref={wheelOuterRef}
                  src={WHEEL_OUTER_SRC}
                  width="600"
                  height="600"
                  alt=""
                  className={styles.wheelLayer}
                  decoding="async"
                />
              </div>
              <div className={`${styles.wheelFade} wheel-spokes-fade`}>
                <img
                  ref={wheelSpokesRef}
                  src={WHEEL_SPOKES_SRC}
                  width="600"
                  height="600"
                  alt=""
                  className={styles.wheelLayer}
                  decoding="async"
                />
              </div>
              <div className={`${styles.wheelFade} wheel-hub-fade`}>
                <img
                  ref={wheelHubRef}
                  src={WHEEL_HUB_SRC}
                  width="600"
                  height="600"
                  alt=""
                  className={styles.wheelLayer}
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* 3. Independent Hands Transform Container (inherits zero wheel motion) */}
          <div className={styles.handsContainer} aria-hidden="true">
            <div className={`${styles.handsImpactLayer} hands-impact-layer`}>
              <canvas
                ref={canvasRef}
                width="1040"
                height="960"
                className={styles.handsCanvas}
              />
            </div>
          </div>
        </div>

        <h2 className={styles.domainTitle} aria-label="Domain Expansion">
          <span className={`${styles.titleWord} title-left`}>DOMAIN</span>{" "}
          <span className={`${styles.titleWord} title-right`}>EXPANSION</span>
        </h2>

        <p className={`${styles.domainSub} domain-title-part`}>
          FULL STACK ARCHITECTURE // SONAL SAI
        </p>

        <div className={`${styles.slashBar} domain-title-part`} />
      </div>

      {/* Expanding red energy wave and cinematic red-and-black engulfing wash */}
      <div className={`${styles.expandEnergyRing} expand-energy-ring`} aria-hidden="true" />
      <div className={`${styles.domainWash} domain-wash`} aria-hidden="true" />

      <button
        type="button"
        className={styles.skipBtn}
        onClick={handleSkip}
        aria-label="Skip Domain Expansion Intro"
      >
        SKIP &gt;&gt;
      </button>
    </div>
  );
};

DomainExpansion.propTypes = {
  onComplete: PropTypes.func.isRequired,
};

export default DomainExpansion;
