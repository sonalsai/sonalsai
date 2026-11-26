import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import styles from "./LiquidLogo.module.scss";
import { prefersReducedMotion } from "../../utils/mangaMotion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform sampler2D u_mask;

  void main() {
    vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
    float alpha = texture2D(u_mask, uv).a;
    if (alpha < 0.08) discard;

    vec2 centered = uv - 0.5;
    float dist = length(centered - (u_pointer - 0.5) * 0.35);

    float wave1 = sin(uv.x * 9.0 + u_time * 1.4 + sin(uv.y * 6.0 - u_time));
    float wave2 = cos(uv.y * 10.0 - u_time * 1.1 + dist * 8.0);
    float ridge = smoothstep(-0.3, 0.9, (wave1 + wave2) * 0.5);

    vec3 darkChrome = vec3(0.11, 0.12, 0.16);
    vec3 silverChrome = vec3(0.95, 0.94, 0.90);
    vec3 crimsonEdge = vec3(0.90, 0.12, 0.16);
    vec3 paperEdge = vec3(0.95, 0.92, 0.87);

    vec3 color = mix(darkChrome, silverChrome, ridge);
    float edgeHighlight = pow(1.0 - abs(ridge - 0.5) * 2.0, 3.0);
    color += mix(paperEdge, crimsonEdge, sin(u_time * 0.8 + uv.x * 4.0) * 0.5 + 0.5) * edgeHighlight * 0.55;

    float specular = smoothstep(0.75, 0.98, ridge) * 0.35;
    color += vec3(specular);

    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Draws the "SS" monogram silhouette onto an offscreen canvas used as the WebGL mask texture.
 */
function buildMonogramCanvas(size = 256) {
  const offscreen = document.createElement("canvas");
  offscreen.width = size;
  offscreen.height = size;
  const ctx = offscreen.getContext("2d");
  if (!ctx) return offscreen;

  ctx.clearRect(0, 0, size, size);

  // Outer hexagonal/cut manga seal frame
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = size * 0.055;
  ctx.beginPath();
  const pad = size * 0.1;
  const cut = size * 0.18;
  ctx.moveTo(pad + cut, pad);
  ctx.lineTo(size - pad, pad);
  ctx.lineTo(size - pad, size - pad - cut);
  ctx.lineTo(size - pad - cut, size - pad);
  ctx.lineTo(pad, size - pad);
  ctx.lineTo(pad, pad + cut);
  ctx.closePath();
  ctx.stroke();

  // Bold SS monogram
  ctx.fillStyle = "#ffffff";
  ctx.font = `900 ${Math.round(size * 0.48)}px "Anton", "Impact", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SS", size * 0.5, size * 0.53);

  return offscreen;
}

/**
 * Liquid-metal "SS" monogram badge powered by a lightweight WebGL fragment shader,
 * with automatic CSS metallic fallback when WebGL or reduced-motion is active.
 */
const LiquidLogo = ({ size = 48, className = "" }) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setFallbackMode(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const compileShader = (type, source) => {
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

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const pointerLoc = gl.getUniformLocation(program, "u_pointer");

    const maskCanvas = buildMonogramCanvas(256);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      maskCanvas
    );

    let rafId = 0;
    const start = performance.now();

    const render = (now) => {
      const elapsed = (now - start) / 1000;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(pointerLoc, pointerRef.current.x, pointerRef.current.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  return (
    <div
      className={`${styles.liquidLogo} ${className}`}
      style={{ width: size, height: size }}
      onMouseMove={handlePointerMove}
      aria-label="Sonal Sai Monogram"
    >
      {fallbackMode ? (
        <div className={styles.fallbackSeal}>
          <span>SS</span>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          width={size * 2}
          height={size * 2}
          className={styles.canvas}
        />
      )}
    </div>
  );
};

LiquidLogo.propTypes = {
  size: PropTypes.number,
  className: PropTypes.string,
};

export default LiquidLogo;
