import * as THREE from "three";
import { prefersStill } from "../utils/scroll";
import { createModels } from "./models";
import { createStage, damp } from "./stage";

const COUNT = 5;
const ignore = () => {};
const REST_TURN = [-0.25, -0.35, 0.3, -0.2, 0.15];
const SECONDS_PER_DEMO = 2.4;

/** Tall screens get two columns and a higher camera. */
const isTall = () => innerWidth / innerHeight < 0.8;
const places = () =>
  isTall()
    ? [[-1.42, -3.3], [1.42, -3.3], [-1.42, -0.45], [1.42, -0.45], [0, 2.2]]
    : [[-5.3, 0.2], [-2.6, -0.5], [0.05, 0.35], [2.75, -0.45], [5.45, 0.25]];

/**
 * The five models in one 3D scene. Station 0 shows them all; station 1 to 5
 * moves the camera to one. `onHover(i)` and `onPick(i)` report the mouse, with
 * -1 for nothing. Returns null when 3D is not available.
 */
export function createFiveModels(host, { station: firstStation, onHover = ignore, onPick = ignore, onFail = ignore }) {
  const models = createModels();
  let station = firstStation;
  let hover = -1;
  let extraTurn = 0;
  let dragFrom = null;
  let started = 0;
  let cameraPlaced = false;
  const mouse = { x: 0, y: 0 };
  const eye = new THREE.Vector3();
  const look = new THREE.Vector3();
  const eyeAim = new THREE.Vector3();
  const lookAim = new THREE.Vector3();

  const stage = createStage(host, {
    fov: 26,
    onFail,
    onResize: () => {
      cameraPlaced = false;
    },
    update,
  });
  if (!stage) return null;
  const { scene, camera, canvas } = stage;

  const sun = new THREE.DirectionalLight("#fff4e6", 2.15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 60 });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.ShadowMaterial({ opacity: 0.24, color: "#1b2126" })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(sun, sun.target, new THREE.HemisphereLight("#ffffff", "#b9c6d0", 0.62), floor);

  /** Where model i stands now. While one is chosen, the others wait off to the sides. */
  const placeOf = (i) => {
    const [x, z] = places()[i];
    if (!station || station === i + 1) return [x, z];
    const gap = isTall() ? 9 : (4 * host.clientWidth) / host.clientHeight; // wider screens see further
    return [x + (i + 1 - station) * gap, z];
  };

  const dropIn = !prefersStill && station === 0;
  models.forEach((model, i) => {
    const [x, z] = placeOf(i);
    // A plain box is easier to point at than thin rings and bars.
    const target = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.6, 1.8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    target.position.y = 1.2;
    target.userData.index = i;
    model.group.add(target);
    scene.add(model.group);
    Object.assign(model, {
      target, x, z,
      height: dropIn ? 8.5 : 0,
      fall: 0,
      worked: 0,
      effort: 0,
      turn: REST_TURN[i],
      size: 1,
    });
    model.tick(0.001, 1);
  });

  function aimCamera() {
    if (station === 0) {
      if (isTall()) {
        eyeAim.set(0, 20.6, 19.4);
        lookAim.set(0, 2.75, -1.5);
      } else {
        const back = Math.max(1, 1.62 / camera.aspect);
        eyeAim.set(mouse.x * 0.7, 5 - mouse.y * 0.35, 19 * back);
        lookAim.set(0.05, 2.75 * back, 0);
      }
      return;
    }
    const [x, z] = places()[station - 1];
    if (isTall()) {
      eyeAim.set(x, 2.9, z + 14.6);
      lookAim.set(x, -0.25, z);
    } else {
      const side = Math.min(2.2, 0.92 * camera.aspect); // leaves room for the words on the left
      eyeAim.set(x - side + mouse.x * 0.5, 2.7 - mouse.y * 0.3, z + 8.8);
      lookAim.set(x - side, 1.12, z);
    }
  }

  function moveModel(model, i, dt, time, age) {
    const still = prefersStill || stage.paused;
    const chosen = station === i + 1;
    const demo =
      !still && station === 0 && hover < 0 && age > 1.3 && Math.floor(time / SECONDS_PER_DEMO) % COUNT === i;
    const working = chosen || hover === i || demo;
    const [x, z] = placeOf(i);
    let moving = false;

    model.x = damp(model.x, x, 3.6, dt);
    model.z = damp(model.z, z, 3.6, dt);

    // Falls from above and lands on a spring, one after another.
    if (model.height > 0.0005 || Math.abs(model.fall) > 0.01) {
      moving = true;
      if (age > 0.12 + i * 0.09) {
        model.fall += (-150 * model.height - 17 * model.fall) * dt;
        model.height += model.fall * dt;
      }
    }

    model.effort = damp(model.effort, working ? 1 : 0, working ? 6 : 2.2, dt);
    if (!still) {
      model.worked += dt * model.effort;
      if (model.effort > 0.01) moving = true;
    }

    let turnAim = REST_TURN[i];
    if (chosen) turnAim += extraTurn;
    else if (hover === i) turnAim += 0.3;
    model.turn = damp(model.turn, turnAim, 6, dt);
    if (Math.abs(model.turn - turnAim) > 0.002) moving = true;

    model.size = damp(model.size, isTall() && station === 0 ? 0.84 : 1, 4, dt);
    model.group.position.set(model.x, Math.max(-0.02, model.height), model.z);
    model.group.rotation.y = model.turn;
    model.group.scale.setScalar(model.size);
    model.tick(model.worked + 0.001, dt);
    return moving;
  }

  function update(dt, time) {
    started ||= performance.now();
    const age = (performance.now() - started) / 1000;
    let moving = station === 0 && !prefersStill && !stage.paused;

    aimCamera();
    if (!cameraPlaced) {
      cameraPlaced = true;
      eye.copy(eyeAim);
      look.copy(lookAim);
    }
    for (const axis of ["x", "y", "z"]) {
      eye[axis] = damp(eye[axis], eyeAim[axis], 3.6, dt);
      look[axis] = damp(look[axis], lookAim[axis], 3.9, dt);
    }
    if (eye.distanceTo(eyeAim) > 0.003) moving = true;
    camera.position.copy(eye);
    camera.lookAt(look);

    const centre = station ? places()[station - 1][0] : 0;
    sun.target.position.set(centre, 0, 0);
    sun.position.set(centre - 5, 9, 6);

    models.forEach((model, i) => {
      if (moveModel(model, i, dt, time, age)) moving = true;
    });
    return moving;
  }

  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const modelUnder = (event) => {
    const box = canvas.getBoundingClientRect();
    point.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      -((event.clientY - box.top) / box.height) * 2 + 1
    );
    ray.setFromCamera(point, camera);
    const [hit] = ray.intersectObjects(models.map((model) => model.target));
    return hit ? hit.object.userData.index : -1;
  };

  canvas.addEventListener("pointermove", (event) => {
    if (dragFrom !== null) {
      extraTurn += (event.clientX - dragFrom) * 0.01;
      dragFrom = event.clientX;
    } else if (event.pointerType === "mouse") {
      const under = modelUnder(event);
      mouse.x = point.x;
      mouse.y = point.y;
      if (station) canvas.style.cursor = "grab";
      else {
        canvas.style.cursor = under >= 0 ? "pointer" : "";
        onHover(under);
      }
    }
    stage.wake(700);
  });
  canvas.addEventListener("pointerleave", () => {
    mouse.x = 0;
    mouse.y = 0;
    onHover(-1);
    stage.wake(700);
  });
  canvas.addEventListener("pointerdown", (event) => {
    if (!station) return;
    dragFrom = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  });
  const stopDragging = () => {
    dragFrom = null;
  };
  canvas.addEventListener("pointerup", stopDragging);
  canvas.addEventListener("pointercancel", stopDragging);
  canvas.addEventListener("click", (event) => {
    if (station) return;
    const under = modelUnder(event);
    if (under >= 0) onPick(under);
  });

  return {
    setStation(next) {
      if (next === station) return;
      station = next;
      extraTurn = 0;
      canvas.style.cursor = "";
      stage.wake(900);
    },
    setHover(next) {
      hover = next;
      stage.wake(700);
    },
    turn(direction) {
      extraTurn += direction * 0.7;
      stage.wake(900);
    },
    setPaused(paused) {
      stage.paused = paused;
      stage.wake();
    },
    dispose: stage.dispose,
  };
}
