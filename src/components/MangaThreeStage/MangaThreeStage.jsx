import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./MangaThreeStage.module.scss";

const MangaThreeStage = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0, 10.5);

    const speedGeometry = new THREE.BufferGeometry();
    const speedPoints = [];
    for (let i = 0; i < 38; i += 1) {
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 6 - 1;
      const length = 0.12 + Math.random() * 0.85;
      speedPoints.push(new THREE.Vector3(x, y, z), new THREE.Vector3(x + length, y - length * 0.22, z));
    }
    speedGeometry.setFromPoints(speedPoints);
    const speedLines = new THREE.LineSegments(
      speedGeometry,
      new THREE.LineBasicMaterial({ color: 0xf3ebdd, transparent: true, opacity: 0.12 })
    );
    scene.add(speedLines);

    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 8.2, 0.035),
      new THREE.MeshBasicMaterial({ color: 0xe51e2a, transparent: true, opacity: 0.2 })
    );
    blade.position.set(4.7, 0, -1.7);
    blade.rotation.z = -0.38;
    scene.add(blade);

    const pointer = { x: 0, y: 0 };
    const destination = { x: 0, y: 0 };
    let frame = 0;
    let rafId = 0;
    let lastSection = "hero";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateFromScroll = () => {
      const sections = ["hero", "about", "disciplines", "skills", "projects", "experience", "contact"];
      const center = window.innerHeight * 0.5;
      const activeSection = sections
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return { id: element.id, distance: Math.abs(rect.top + rect.height * 0.5 - center) };
        })
        .sort((a, b) => a.distance - b.distance)[0];

      if (activeSection && activeSection.id !== lastSection) {
        lastSection = activeSection.id;
      }
    };

    const onScroll = () => {
      updateFromScroll();
      if (reducedMotion) render();
    };

    const onPointerMove = (event) => {
      destination.x = (event.clientX / window.innerWidth - 0.5) * 0.12;
      destination.y = -(event.clientY / window.innerHeight - 0.5) * 0.08;
    };
    const onPointerLeave = () => {
      destination.x = 0;
      destination.y = 0;
    };
    const onResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.position.z = width < 700 ? 12 : width < 1100 ? 11 : 10.5;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      renderer.setSize(width, height);
      updateFromScroll();
      if (reducedMotion) render();
    };

    let lastTick = Number.NEGATIVE_INFINITY;
    const render = (time = 0) => {
      if (!reducedMotion) rafId = window.requestAnimationFrame(render);
      if (!reducedMotion && time - lastTick < 1000 / 30) return;
      lastTick = time;
      frame += 1;
      pointer.x += (destination.x - pointer.x) * 0.035;
      pointer.y += (destination.y - pointer.y) * 0.035;
      const aboutMode = lastSection === "about";
      speedLines.position.y = reducedMotion ? 0 : Math.sin(frame * 0.004) * 0.12;
      const atmosphereOpacity = reducedMotion ? 1 : 0.08;
      speedLines.material.opacity += ((aboutMode ? 0.12 : 0) - speedLines.material.opacity) * atmosphereOpacity;
      blade.material.opacity += ((aboutMode ? 0.12 : 0) - blade.material.opacity) * atmosphereOpacity;
      blade.rotation.z = -0.38 + (reducedMotion ? 0 : Math.sin(frame * 0.003) * 0.025);
      camera.position.x += (pointer.x * 1.5 - camera.position.x) * (reducedMotion ? 1 : 0.025);
      camera.position.y += (pointer.y * 1.5 - camera.position.y) * (reducedMotion ? 1 : 0.025);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    updateFromScroll();
    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
        object.material?.map?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className={styles.stage} aria-hidden="true" />;
};

export default MangaThreeStage;
