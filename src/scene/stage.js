import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { prefersStill } from "../utils/scroll";

/** Moves a towards b at the same speed on any screen. Jumps there when motion is reduced. */
export const damp = (a, b, speed, dt) => (prefersStill ? b : b + (a - b) * Math.exp(-speed * dt));

const SLOW_FRAME_MS = 26;
const SLOW_FRAMES_BEFORE_STEP_DOWN = 24;

/**
 * A canvas inside `host` that draws only while something moves, it is on
 * screen and the tab is open. `update(dt, time)` returns true to keep drawing.
 * If the computer is slow it lowers the resolution first, then drops shadows.
 * Returns null, after calling onFail, when 3D is not available.
 */
export function createStage(host, { fov, onResize, onFail, update }) {
  const canvas = document.createElement("canvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    onFail();
    return null;
  }
  host.append(canvas);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 120);
  const generator = new THREE.PMREMGenerator(renderer);
  const room = generator.fromScene(new RoomEnvironment(), 0.04);
  generator.dispose();
  scene.environment = room.texture;
  scene.environmentIntensity = 0.42;

  let ratio = Math.min(devicePixelRatio, 1.75);
  let slowFrames = 0;
  let onScreen = true;
  let frame = 0;
  let last = 0;
  let time = 0;
  let awakeUntil = 0;
  let drawnOnce = false;
  const stage = { canvas, scene, camera, wake, dispose, paused: false };

  function stepDown() {
    slowFrames = 0;
    if (ratio > 1) {
      ratio = 1;
      renderer.setPixelRatio(1);
      renderer.setSize(host.clientWidth, host.clientHeight, false);
    } else if (renderer.shadowMap.enabled) {
      renderer.shadowMap.enabled = false;
      scene.traverse((object) => {
        if (object.material) object.material.needsUpdate = true;
      });
    }
  }

  function draw(now) {
    frame = 0;
    if (last) {
      slowFrames = now - last > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 2);
      if (slowFrames > SLOW_FRAMES_BEFORE_STEP_DOWN) stepDown();
    }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (!stage.paused && !prefersStill) time += dt;
    const moving = update(dt, time);
    renderer.render(scene, camera);
    if (moving || now < awakeUntil) ask();
    else last = 0;
  }

  function ask() {
    if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function wake(ms = 400) {
    awakeUntil = performance.now() + ms;
    ask();
  }

  const resize = new ResizeObserver(() => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    onResize();
    wake();
    if (!drawnOnce) {
      drawnOnce = true;
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
  });
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    wake();
  });
  const onTabChange = () => wake();
  const onContextLost = (event) => {
    event.preventDefault();
    dispose();
    onFail();
  };
  resize.observe(host);
  visibility.observe(host);
  document.addEventListener("visibilitychange", onTabChange);
  canvas.addEventListener("webglcontextlost", onContextLost);

  function dispose() {
    onScreen = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", onTabChange);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    scene.traverse((object) => {
      object.geometry?.dispose();
      object.material?.dispose();
    });
    room.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }

  return stage;
}
