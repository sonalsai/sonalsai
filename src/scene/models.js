import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { damp } from "./stage";

/*
 * Five small models, one per app, in the order of `apps` in constants/site.js.
 * Each does what its app does. Every builder returns { group, tick(t, dt) },
 * where t is the time that model has spent working, so a resting model stops
 * where it is.
 */

const INK = "#1b2126";
const WHITE = "#ffffff";
const MINT = "#4be3c1";

/** One material per colour, shared by all the parts of one set of models. */
function paints() {
  const made = new Map();
  return (color) => {
    if (!made.has(color)) {
      made.set(
        color,
        new THREE.MeshPhysicalMaterial({
          color,
          roughness: 0.42,
          clearcoat: 0.35,
          clearcoatRoughness: 0.35,
        })
      );
    }
    return made.get(color);
  };
}

const at = (geometry, material, x = 0, y = 0, z = 0) => {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};
const ball = (radius) => new THREE.SphereGeometry(radius, 32, 20);
const box = (w, h, d, radius = 0.05) => new RoundedBoxGeometry(w, h, d, 4, radius);
const puck = (r, h, bevel = 0.05) => {
  const profile = [
    [0, 0],
    [r - bevel, 0],
    [r - bevel * 0.3, bevel * 0.3],
    [r, bevel],
    [r, h - bevel],
    [r - bevel * 0.3, h - bevel * 0.3],
    [r - bevel, h],
    [0, h],
  ];
  return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 64);
};
const tube = (points, radius, segments = 80) => {
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(...point)),
    false,
    "catmullrom",
    0.5
  );
  return new THREE.TubeGeometry(curve, segments, radius, 16);
};
/** Position in an endless loop, always 0 to 1. */
const loop = (x) => ((x % 1) + 1) % 1;

/** Xlernz: 11 paper notes, one per subject, on three rings, one per level, with the badge on top. */
function rings(paint) {
  const NOTES = ["#cf9576", WHITE, "#5e6b55", "#e6d3a8"];
  const SUBJECTS = 11;
  const group = new THREE.Group();
  group.add(
    at(puck(0.62, 0.16), paint(WHITE)),
    at(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 20), paint(INK), 0, 0.95, 0)
  );
  const badge = new THREE.Group();
  badge.position.y = 2.05;
  for (const [radius, depth, color] of [[0.27, 0.1, "#a85d3f"], [0.19, 0.13, WHITE]]) {
    const plate = at(new THREE.CylinderGeometry(radius, radius, depth, 6), paint(color));
    plate.rotation.x = Math.PI / 2;
    badge.add(plate);
  }
  group.add(badge);
  const turning = [
    { radius: 1.08, y: 0.72, speed: 0.32 },
    { radius: 0.8, y: 1.22, speed: -0.45 },
    { radius: 0.52, y: 1.62, speed: 0.6 },
  ].map(({ radius, y, speed }) => {
    const ring = new THREE.Group();
    ring.position.y = y;
    const wire = at(new THREE.TorusGeometry(radius, 0.014, 12, 120), paint(INK));
    wire.rotation.x = Math.PI / 2;
    ring.add(wire);
    const size = radius * 0.43;
    for (let k = 0; k < SUBJECTS; k += 1) {
      const note = new THREE.Group();
      note.rotation.y = (k / SUBJECTS) * Math.PI * 2;
      note.add(at(box(size, size, 0.025, 0.012), paint(NOTES[k % NOTES.length]), 0, -size * 0.42, radius));
      ring.add(note);
    }
    group.add(ring);
    return { ring, speed };
  });
  return {
    group,
    tick: (t) => {
      for (const { ring, speed } of turning) ring.rotation.y = t * speed;
      badge.rotation.y = Math.sin(t * 0.9) * 0.5;
    },
  };
}

/** GameHub: a five by five bingo card whose winning line keeps changing. */
function bingo(paint) {
  const COLUMNS = ["#1f86e0", "#e5386d", "#ff7a45", "#2fae60", "#8b5cf6"]; // B, I, N, G, O
  const group = new THREE.Group();
  group.add(at(box(1.7, 0.16, 0.7), paint(WHITE), 0, 0.08, 0));
  const card = new THREE.Group();
  card.position.set(0, 1.18, 0);
  card.rotation.x = -0.2;
  card.add(at(box(2.04, 2.04, 0.12, 0.1), paint("#14162b"), 0, 0, -0.1));
  group.add(card);

  const tiles = [];
  for (let y = 0; y < 5; y += 1) {
    for (let x = 0; x < 5; x += 1) {
      const tile = new THREE.Group();
      tile.position.set((x - 2) * 0.385, (2 - y) * 0.385, 0.06);
      const peg = at(ball(0.1), paint(WHITE), 0, 0, -0.09);
      peg.scale.z = 0.6;
      tile.add(
        at(box(0.34, 0.34, 0.12, 0.05), paint(WHITE)),
        at(box(0.34, 0.34, 0.06, 0.03), paint(COLUMNS[x]), 0, 0, -0.05),
        peg
      );
      card.add(tile);
      tiles.push({ tile, x, y, angle: 0 });
    }
  }
  const wins = [
    (x, y) => x === y,
    (x, y) => y === 2,
    (x, y) => x + y === 4,
    (x) => x === 1,
    (x, y) => (x % 4 === 0 && y % 4 === 0) || (x === 2 && y === 2),
  ];
  const SECONDS_PER_WIN = 1.9;
  return {
    group,
    tick: (t, dt) => {
      const round = Math.floor(t / SECONDS_PER_WIN);
      const progress = loop(t / SECONDS_PER_WIN);
      for (const entry of tiles) {
        const turned = progress * 1.6 > (entry.x + entry.y) * 0.07;
        const win = wins[(((turned ? round : round - 1) % 5) + 5) % 5];
        entry.angle = damp(entry.angle, win(entry.x, entry.y) ? Math.PI : 0, 9, dt);
        entry.tile.rotation.y = entry.angle;
        entry.tile.position.z = 0.06 + Math.sin(entry.angle) * 0.2;
      }
    },
  };
}

/** GitQuest: a main line, one branch that merges and one still open. */
function branches(paint) {
  const [light, dark] = ["#ff8a1f", "#b45200"];
  const group = new THREE.Group();
  const main = [[0, 0.1, 0], [0, 1.2, 0], [0, 2.4, 0]];
  const merged = [
    [0, 0.5, 0], [-0.25, 0.72, 0.05], [-0.62, 1.0, 0.1],
    [-0.62, 1.55, 0.1], [-0.25, 1.86, 0.05], [0, 2.08, 0],
  ];
  const open = [[0, 0.95, 0], [0.25, 1.15, -0.05], [0.66, 1.45, -0.1], [0.66, 2.05, -0.1]];
  group.add(
    at(puck(0.62, 0.16), paint(WHITE)),
    at(tube(main, 0.055), paint(INK)),
    at(tube(merged, 0.05), paint(light)),
    at(tube(open, 0.05), paint(dark))
  );
  const commits = [
    [0, 0.5, 0, WHITE], [0, 0.95, 0, WHITE], [-0.62, 1.05, 0.1, light],
    [-0.62, 1.5, 0.1, light], [0.66, 1.52, -0.1, dark], [0, 1.5, 0, WHITE],
    [0, 2.08, 0, WHITE], [0.66, 2.05, -0.1, dark], [0, 2.4, 0, light],
  ].map(([x, y, z, color]) => at(ball(0.15), paint(color), x, y, z));
  group.add(...commits);
  return {
    group,
    // A pulse climbs the tree, swelling each commit as it passes.
    tick: (t) => {
      for (const commit of commits) {
        const distance = (loop(t * 0.55 - commit.position.y / 3.4) - 0.1) / 0.07;
        commit.scale.setScalar(1 + 0.42 * Math.exp(-(distance ** 2)));
      }
    },
  };
}

/** DevDesk: a request goes in and a response comes back between two braces. */
function braces(paint) {
  const group = new THREE.Group();
  group.add(at(box(1.9, 0.16, 0.7), paint(WHITE), 0, 0.08, 0));
  const half = [
    [0.32, 2.3, 0], [0.12, 2.24, 0], [0.06, 2.02, 0], [0.06, 1.62, 0], [-0.02, 1.4, 0], [-0.17, 1.28, 0],
    [-0.02, 1.16, 0], [0.06, 0.94, 0], [0.06, 0.54, 0], [0.12, 0.32, 0], [0.32, 0.26, 0],
  ];
  const twoSided = paint("#2f5fe0").clone(); // the right brace is mirrored, which turns its faces inside out
  twoSided.side = THREE.DoubleSide;
  for (const side of [-1, 1]) {
    const brace = at(tube(half, 0.095, 140), twoSided, side * 0.86, 0, 0);
    brace.scale.x = -side;
    group.add(brace);
    for (const y of [0.26, 2.3]) group.add(at(ball(0.095), paint("#2f5fe0"), side * 0.54, y, 0));
  }
  const rows = [
    [1.78, "#e08a1e", 0.62],
    [1.28, INK, 0.84],
    [0.78, "#b02a6b", 0.5],
  ].map(([y, color, width]) => {
    const bar = at(box(1, 0.22, 0.22, 0.1), paint(color), 0, y, 0);
    group.add(bar);
    return { bar, width };
  });
  return {
    group,
    tick: (t) =>
      rows.forEach(({ bar, width }, i) => {
        const p = loop(t * 0.42 - i * 0.12);
        let shown = 1;
        if (p < 0.16) shown = p / 0.16;
        else if (p > 0.86) shown = (1 - p) / 0.14;
        bar.scale.x = Math.max(0.24, (1 - (1 - shown) ** 3) * width);
        bar.position.x = -0.42 + bar.scale.x / 2;
      }),
  };
}

/** SwiftDrop: a file crosses from a laptop to a phone in small pieces. White and mint, like the two halves of its ticket. */
function transfer(paint) {
  const group = new THREE.Group();
  group.add(at(box(2.5, 0.1, 0.9, 0.05), paint(WHITE), 0, 0.05, 0));

  const laptop = new THREE.Group();
  laptop.position.set(-0.8, 0.12, 0);
  laptop.rotation.y = 0.35;
  const lid = at(box(0.98, 0.68, 0.06, 0.03), paint(INK), 0, 0.4, -0.24);
  const screen = at(box(0.88, 0.58, 0.02, 0.01), paint(WHITE), 0, 0.4, -0.2);
  lid.rotation.x = -0.16;
  screen.rotation.x = -0.16;
  laptop.add(at(box(0.98, 0.07, 0.66, 0.03), paint(INK), 0, 0.04, 0.12), lid, screen);

  const phone = new THREE.Group();
  phone.position.set(0.88, 0.12, 0);
  phone.rotation.y = -0.4;
  phone.add(
    at(box(0.46, 0.92, 0.08, 0.035), paint(INK), 0, 0.48, 0),
    at(box(0.4, 0.8, 0.02, 0.01), paint(MINT), 0, 0.48, 0.045)
  );
  group.add(laptop, phone);

  const COUNT = 9;
  const pieces = Array.from({ length: COUNT }, (_, i) =>
    at(box(0.17, 0.17, 0.17, 0.035), paint(i % 3 ? MINT : WHITE))
  );
  group.add(...pieces);
  return {
    group,
    tick: (t) =>
      pieces.forEach((piece, i) => {
        const p = loop((i + 0.5) / COUNT + t * 0.2);
        const arc = Math.sin(p * Math.PI);
        piece.position.set(-0.76 + 1.62 * p, 0.62 + arc * 1.35, 0.02 + arc * 0.1);
        piece.rotation.set(p * 6.3, p * 3.1, 0);
        piece.scale.setScalar(Math.min(1, Math.max(0.001, Math.min(p, 1 - p) / 0.09)));
      }),
  };
}

export function createModels() {
  const paint = paints();
  return [rings, bingo, branches, braces, transfer].map((build) => build(paint));
}
