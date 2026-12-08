import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { planByLetter } from "@/data/plans";
import { POSITIONS } from "@/data/site";
import type { Unit } from "@/lib/types";
import { windowOf } from "@/lib/units";

export interface SceneState {
  /** Unit numbers that pass the current filters. Everything else is dimmed. */
  visible: ReadonlySet<number>;
  building: number | null;
  unit: number | null;
}

export interface SceneOptions {
  units: readonly Unit[];
  today: Date;
  fontFamily: string;
  onPickUnit: (unit: number) => void;
  onPickBuilding: (building: number) => void;
}

export interface SceneApi {
  update: (state: SceneState) => void;
  home: () => void;
  zoom: (factor: number) => void;
  /** Turn the view around the current target, in radians. The single-tap alternative to dragging. */
  rotate: (angle: number) => void;
  /** Pause or resume decorative motion (traffic). */
  setMotion: (on: boolean) => void;
  dispose: () => void;
}

type Tile = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
type Ctx = CanvasRenderingContext2D;

const FLOOR_H = 3.2;
const CELL = 4.2;
const COLOR = { available: "#0B8F5A", soon: "#F29F05", unavailable: "#E4E9F0" } as const;

function ctx2d(canvas: HTMLCanvasElement): Ctx {
  const q = canvas.getContext("2d");
  if (!q) throw new Error("2D canvas is not available");
  return q;
}

function roundRect(q: Ctx, x: number, y: number, w: number, h: number, r: number) {
  q.beginPath();
  const withRound = q as unknown as { roundRect?: (x: number, y: number, w: number, h: number, r: number) => void };
  if (typeof withRound.roundRect === "function") withRound.roundRect(x, y, w, h, r);
  else q.rect(x, y, w, h);
}

/**
 * Builds the schematic 3D community model inside `host`.
 * Layout comes from POSITIONS; unit tiles and pins reflect the availability passed in.
 */
export function createScene(host: HTMLElement, opts: SceneOptions): SceneApi {
  const { units, today, fontFamily } = opts;
  const byNumber = new Map(units.map((u) => [u.number, u]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = () => host.clientWidth || 1;
  const height = () => host.clientHeight || 1;
  const font = (weight: number, px: number) => `${weight} ${px}px ${fontFamily}`;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width(), height());
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#EEF3F8");
  const camera = new THREE.PerspectiveCamera(42, width() / height(), 1, 1400);
  const HOME_TARGET = new THREE.Vector3(0, 0, 3);
  const HOME_DIR = new THREE.Vector3(0, 108, 112).sub(HOME_TARGET).normalize();
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.maxPolarAngle = 1.32;
  controls.minDistance = 22;
  controls.maxDistance = 420;
  controls.screenSpacePanning = false;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9a8c, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.75);
  sun.position.set(-60, 120, 70);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -110, right: 110, top: 80, bottom: -80, near: 10, far: 300 });
  scene.add(sun);

  const lambert = (color: number) => new THREE.MeshLambertMaterial({ color });
  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, cast = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  const sx = (x: number) => (x - 715) / 10;
  const sz = (y: number) => (y - 520) / 10;

  // Ground
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(600, 500), lambert(0xe3ebf3));
  outside.rotation.x = -Math.PI / 2;
  outside.receiveShadow = true;
  scene.add(outside);
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(152, 106), lambert(0xc4e0bd));
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.set(sx(715) + 0.8, 0.02, sz(520));
  lawn.receiveShadow = true;
  scene.add(lawn);

  // Roads
  const roadMat = lambert(0x4b566b);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf2f2ea });
  const flat = (w: number, d: number, x: number, z: number, mat: THREE.Material = roadMat, y = 0.05) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  const loop = { x0: sx(132), x1: sx(1368), z0: sz(140), z1: sz(852) };
  const ROAD_W = 3;
  flat(loop.x1 - loop.x0 + ROAD_W, ROAD_W, (loop.x0 + loop.x1) / 2, loop.z0);
  flat(loop.x1 - loop.x0 + ROAD_W, ROAD_W, (loop.x0 + loop.x1) / 2, loop.z1);
  flat(ROAD_W, loop.z1 - loop.z0, loop.x0, (loop.z0 + loop.z1) / 2);
  flat(ROAD_W, loop.z1 - loop.z0, loop.x1, (loop.z0 + loop.z1) / 2);
  const streetX = sx(-56);
  flat(5, 400, streetX, 0);
  for (let z = -190; z < 190; z += 6) flat(0.25, 2.6, streetX, z, lineMat, 0.07);
  flat(loop.x0 - streetX, 2.2, (streetX + loop.x0) / 2, sz(708));
  box(0.4, 1.6, 0.4, lambert(0x333a3f), loop.x0 - 3, 0.8, sz(708) - 1.6);
  box(5, 0.25, 0.25, lambert(0xc9821a), loop.x0 - 5.5, 1.5, sz(708) - 1.6, false);
  for (let x = loop.x0 + 4; x < loop.x1 - 3; x += 5) {
    flat(2.2, 0.2, x, loop.z0, lineMat, 0.07);
    flat(2.2, 0.2, x, loop.z1, lineMat, 0.07);
  }
  for (let z = loop.z0 + 4; z < loop.z1 - 3; z += 5) {
    flat(0.2, 2.2, loop.x0, z, lineMat, 0.07);
    flat(0.2, 2.2, loop.x1, z, lineMat, 0.07);
  }

  const label = (text: string, w: number, color = "#14213D") => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const q = ctx2d(c);
    q.fillStyle = "rgba(255,255,255,.92)";
    roundRect(q, 4, 4, 504, 88, 22);
    q.fill();
    q.fillStyle = color;
    q.font = font(800, 52);
    q.textAlign = "center";
    q.fillText(text, 256, 62);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
    s.scale.set(w, (w * 96) / 512, 1);
    s.renderOrder = 5;
    scene.add(s);
    return s;
  };
  label("Goldfield Drive", 16).position.set(streetX, 2.5, -40);
  label("Rittiman Rd this way", 15, "#51607A").position.set(streetX, 2.5, -62);
  label("Gated entry", 10).position.set(streetX + 9, 3, sz(708) + 3);

  // Amenities
  const poolMat = lambert(0x8fd0e3);
  const deckMat = lambert(0xe9e4d6);
  for (const [x, y, w, d] of [[375, 402, 9, 4.4], [940, 420, 8, 4]]) {
    box(w + 1.6, 0.2, d + 1.6, deckMat, sx(x), 0.1, sz(y), false);
    box(w, 0.12, d, poolMat, sx(x), 0.22, sz(y), false);
  }
  box(11, 3, 4.4, lambert(0x14213d), sx(225), 1.5, sz(762));
  label("Leasing office", 9).position.set(sx(225), 5.2, sz(762));
  const pgx = sx(1120);
  const pgz = sz(250);
  box(3, 0.15, 3, lambert(0xd9b98c), pgx, 0.08, pgz, false);
  box(0.25, 2, 0.25, lambert(0xc9821a), pgx - 1, 1, pgz);
  box(0.25, 2, 0.25, lambert(0xc9821a), pgx + 1, 1, pgz);
  box(2.4, 0.25, 0.25, lambert(0x3d5afe), pgx, 2, pgz);

  // Trees
  const trunkMat = lambert(0x7a5c3e);
  const leafMats = [lambert(0x5f8f62), lambert(0x4c7d55)];
  const tree = (x: number, z: number, s: number, i: number) => {
    box(0.35 * s, 1.6 * s, 0.35 * s, trunkMat, x, 0.8 * s, z);
    const m = new THREE.Mesh(new THREE.SphereGeometry(1.5 * s, 10, 8), leafMats[i % 2]);
    m.position.set(x, 2.4 * s, z);
    m.castShadow = true;
    scene.add(m);
  };
  const TREES = [[600, 420], [1150, 420], [1050, 600], [1200, 720], [560, 760], [820, 760], [1180, 560], [1000, 950], [1250, 950], [400, 960], [300, 470], [700, 470], [850, 300], [560, 330]];
  TREES.forEach(([x, y], i) => tree(sx(x), sz(y), 0.9 + ((i * 37) % 10) / 25, i));
  for (let z = -50, i = 0; z < 55; z += 8, i += 1) tree(streetX - 6, z, 1.1, i);

  // Unit tiles
  const unitTexture = (u: Unit) => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 96;
    const q = ctx2d(c);
    const w = windowOf(u, today);
    q.fillStyle = w === "tbd" ? "#FFFFFF" : w === "60" ? "#E3BE7F" : COLOR[u.status];
    q.fillRect(0, 0, 128, 96);
    if (w === "tbd") {
      q.strokeStyle = COLOR.soon;
      q.lineWidth = 10;
      q.strokeRect(5, 5, 118, 86);
    }
    q.textAlign = "center";
    q.textBaseline = "middle";
    if (u.status === "unavailable") {
      q.fillStyle = "#B2BCCB";
      q.font = font(500, 34);
    } else {
      q.fillStyle = u.status === "soon" ? "#1c1300" : "#fff";
      q.font = font(800, 56);
      q.strokeStyle = "rgba(255,255,255,.9)";
      q.lineWidth = 6;
      q.strokeRect(3, 3, 122, 90);
    }
    if (u.status === "soon") {
      q.font = font(800, 46);
      q.fillText(String(u.number), 64, 38);
      q.font = font(700, 22);
      q.fillText(w === "30" ? "within 30 days" : w === "60" ? "31 to 60 days" : "date to confirm", 64, 74);
    } else q.fillText(String(u.number), 64, 50);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  };

  const roofTexture = (building: number, horizontal: boolean, len: number) => {
    const inB = units.filter((u) => u.building === building);
    const ready = inB.filter((u) => u.status === "available").length;
    const soon = inB.filter((u) => u.status === "soon").length;
    const cw = horizontal ? Math.round(64 * len) : 384;
    const ch = horizontal ? 384 : Math.round(64 * len);
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    const q = ctx2d(c);
    q.fillStyle = "#25345A";
    q.fillRect(0, 0, cw, ch);
    q.strokeStyle = "#3D4E7C";
    q.lineWidth = 10;
    q.strokeRect(12, 12, cw - 24, ch - 24);
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.fillStyle = "#fff";
    const [tagText, tagColor] = ready ? [`${ready} ready`, "#0B8F5A"] : soon ? [`${soon} soon`, "#F29F05"] : ["Full", "#6b7680"];
    if (horizontal) {
      q.font = font(800, 220);
      q.fillText(String(building), cw / 2 - Math.min(260, cw * 0.18), ch / 2 + 12);
      const px = cw / 2 + Math.min(150, cw * 0.12);
      q.fillStyle = tagColor;
      roundRect(q, px - 120, ch / 2 - 50, 240, 100, 50);
      q.fill();
      q.fillStyle = "#fff";
      q.font = font(700, 60);
      q.fillText(tagText, px, ch / 2 + 4);
    } else {
      q.font = font(800, 200);
      q.fillText(String(building), cw / 2, ch / 2 - 60);
      q.fillStyle = tagColor;
      roundRect(q, cw / 2 - 150, ch / 2 + 60, 300, 100, 50);
      q.fill();
      q.fillStyle = "#fff";
      q.font = font(700, 60);
      q.fillText(tagText, cw / 2, ch / 2 + 112);
    }
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    return t;
  };

  const roofs = new Map<number, Tile>();
  const tiles = new Map<number, Tile[]>();
  const bodies: THREE.Object3D[] = [];
  const centers = new Map<number, { x: number; z: number; horizontal: boolean; n: number }>();
  const wallMat = lambert(0xfaf7f0);
  const roofMat = lambert(0x25345a);
  const trimMat = lambert(0xd5cfc2);
  const loopCenter = new THREE.Vector3((loop.x0 + loop.x1) / 2, 0, (loop.z0 + loop.z1) / 2);

  for (const [building, px, py, orientation] of POSITIONS) {
    const horizontal = orientation === "h";
    const inB = units.filter((u) => u.building === building);
    const upper = inB.filter((u) => u.floor === 2);
    const lower = inB.filter((u) => u.floor === 1);
    const n = Math.max(upper.length, lower.length);
    const len = n * CELL + 1.2;
    const depth = 6;
    const cx = horizontal ? sx(px + (38 + 42 * n) / 2) : sx(px + 50);
    const cz = horizontal ? sz(py + 52) : sz(py + (56 + 32 * n) / 2);
    const w = horizontal ? len : depth;
    const d = horizontal ? depth : len;

    const body = box(w, FLOOR_H * 2, d, wallMat, cx, FLOOR_H, cz);
    body.userData.building = building;
    const cap = box(w + 0.6, 0.5, d + 0.6, roofMat, cx, FLOOR_H * 2 + 0.25, cz);
    cap.userData.building = building;
    const roof: Tile = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, d + 0.6), new THREE.MeshBasicMaterial({ map: roofTexture(building, horizontal, len) }));
    roof.rotation.x = -Math.PI / 2;
    roof.position.set(cx, FLOOR_H * 2 + 0.52, cz);
    roof.userData.building = building;
    scene.add(roof);
    bodies.push(body, cap, roof);
    roofs.set(building, roof);
    box(w + 0.2, 0.18, d + 0.2, trimMat, cx, FLOOR_H, cz, false);
    centers.set(building, { x: cx, z: cz, horizontal, n });

    const rows: Array<[Unit[], number]> = [[upper, FLOOR_H * 1.5], [lower, FLOOR_H * 0.5]];
    for (const [row, y] of rows) {
      row.forEach((u, i) => {
        const texture = unitTexture(u);
        const offset = -len / 2 + 0.6 + CELL / 2 + i * CELL;
        const pair: Tile[] = [];
        for (const side of [1, -1]) {
          const m: Tile = new THREE.Mesh(new THREE.PlaneGeometry(CELL - 0.45, FLOOR_H - 0.7), new THREE.MeshBasicMaterial({ map: texture, transparent: true }));
          if (horizontal) {
            m.position.set(cx + offset, y, cz + side * (depth / 2 + 0.03));
            if (side < 0) m.rotation.y = Math.PI;
          } else {
            m.position.set(cx + side * (depth / 2 + 0.03), y, cz + offset);
            m.rotation.y = (side * Math.PI) / 2;
          }
          m.userData.unit = u.number;
          scene.add(m);
          pair.push(m);
        }
        tiles.set(u.number, pair);
      });
    }
  }

  // Floating pins over every open home
  const pins = new Map<number, THREE.Sprite>();
  for (const u of units) {
    if (u.status === "unavailable") continue;
    const center = centers.get(u.building);
    const pair = tiles.get(u.number);
    if (!center || !pair) continue;
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 176;
    const q = ctx2d(c);
    const w = windowOf(u, today);
    const ready = u.status === "available";
    q.fillStyle = ready ? COLOR.available : COLOR.soon;
    roundRect(q, 6, 6, 244, 130, 28);
    q.fill();
    q.strokeStyle = "#fff";
    q.lineWidth = 8;
    q.stroke();
    q.beginPath();
    q.moveTo(108, 134);
    q.lineTo(128, 172);
    q.lineTo(148, 134);
    q.closePath();
    q.fill();
    q.fillStyle = ready ? "#fff" : "#1c1300";
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.font = font(800, 78);
    q.fillText(String(u.number), 128, 54);
    q.font = font(700, 28);
    q.fillText(`${planByLetter(u.plan).beds} bed · ${ready ? "now" : w === "30" ? "30 days" : "soon"}`, 128, 108);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
    sprite.scale.set(4.4, 3.02, 1);
    sprite.center.set(0.5, 0);
    sprite.position.set(center.horizontal ? pair[0].position.x : center.x, FLOOR_H * 2 + (u.floor === 2 ? 4.6 : 1.2), center.horizontal ? center.z : pair[0].position.z);
    sprite.renderOrder = 6;
    sprite.userData.unit = u.number;
    scene.add(sprite);
    pins.set(u.number, sprite);
  }

  // Selection markers
  const ring = new THREE.Mesh(new THREE.RingGeometry(1, 1.25, 48), new THREE.MeshBasicMaterial({ color: 0x0f4c81, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.12;
  ring.visible = false;
  scene.add(ring);
  const pickBox = new THREE.Mesh(new THREE.PlaneGeometry(CELL - 0.1, FLOOR_H - 0.35), new THREE.MeshBasicMaterial({ color: 0x0f4c81, transparent: true, opacity: 0.95 }));
  pickBox.visible = false;
  scene.add(pickBox);

  // Cars on the loop road
  const CAR_COLORS = [0xc0392b, 0x2c6fbb, 0xf4f4f4, 0x2b2f33];
  const car = (color: number) => {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 1.1), lambert(color));
    base.position.y = 0.6;
    base.castShadow = true;
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6, 1), lambert(0x1f2b33));
    top.position.set(-0.1, 1.25, 0);
    g.add(base, top);
    scene.add(g);
    return g;
  };
  const perimeter = 2 * (loop.x1 - loop.x0 + (loop.z1 - loop.z0));
  const loopPoint = (dist: number): [number, number, number] => {
    let d = ((dist % perimeter) + perimeter) % perimeter;
    const a = loop.x1 - loop.x0;
    const c = loop.z1 - loop.z0;
    const o = 0.7;
    if (d < a) return [loop.x0 + d, loop.z0 + o, 0];
    d -= a;
    if (d < c) return [loop.x1 - o, loop.z0 + d, Math.PI / 2];
    d -= c;
    if (d < a) return [loop.x1 - d, loop.z1 - o, Math.PI];
    d -= a;
    return [loop.x0 + o, loop.z1 - d, -Math.PI / 2];
  };
  const loopCars = reduceMotion ? [] : [0, 1, 2].map((i) => ({ mesh: car(CAR_COLORS[i]), dist: (i * perimeter) / 3, speed: 6 + i }));
  [0, 1, 2].forEach((i) => {
    const parked = car(CAR_COLORS[(i + 1) % 4]);
    parked.position.set(sx(225) - 4 + i * 3.2, 0, sz(762) + 4.6);
    parked.rotation.y = Math.PI / 2;
  });

  // Tap to pick a home or a building
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let down: [number, number] | null = null;
  const pick = (e: PointerEvent): THREE.Object3D | null => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const targets: THREE.Object3D[] = [...bodies];
    pins.forEach((p) => { if (p.visible) targets.push(p); });
    tiles.forEach((pair) => targets.push(...pair));
    const hits = raycaster.intersectObjects(targets);
    return hits.length ? hits[0].object : null;
  };
  const onDown = (e: PointerEvent) => { down = [e.clientX, e.clientY]; };
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return;
    const hit = pick(e);
    if (!hit) return;
    const unitNumber = hit.userData.unit as number | undefined;
    const unit = unitNumber ? byNumber.get(unitNumber) : undefined;
    if (unit && unit.status !== "unavailable") opts.onPickUnit(unit.number);
    else opts.onPickBuilding(unit ? unit.building : (hit.userData.building as number));
  };
  renderer.domElement.addEventListener("pointerdown", onDown);
  renderer.domElement.addEventListener("pointerup", onUp);

  // Camera
  let tween: { p0: THREE.Vector3; t0: THREE.Vector3; p1: THREE.Vector3; t1: THREE.Vector3; k: number } | null = null;
  const fly = (position: THREE.Vector3, target: THREE.Vector3) => {
    tween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: position, t1: target, k: reduceMotion ? 1 : 0 };
  };
  /** Pull back until the whole site fits the viewport, portrait or landscape. */
  const fitHome = (): THREE.Vector3 => {
    const corners = [[-84, -58], [84, -58], [-84, 58], [84, 58]];
    const v = new THREE.Vector3();
    camera.aspect = width() / height();
    camera.updateProjectionMatrix();
    let dist = 120;
    for (; dist <= 400; dist += 10) {
      camera.position.copy(HOME_TARGET).addScaledVector(HOME_DIR, dist);
      camera.lookAt(HOME_TARGET);
      camera.updateMatrixWorld();
      const fits = corners.every(([x, z]) => {
        v.set(x, 0, z).project(camera);
        return Math.abs(v.x) < 0.97 && Math.abs(v.y) < 0.97;
      });
      if (fits) break;
    }
    return HOME_TARGET.clone().addScaledVector(HOME_DIR, dist);
  };
  camera.position.copy(fitHome());
  controls.target.copy(HOME_TARGET);

  const focusBuilding = (building: number) => {
    const c = centers.get(building);
    if (!c) return;
    const target = new THREE.Vector3(c.x, 3, c.z);
    const dir = c.horizontal ? new THREE.Vector3(0, 0, Math.sign(loopCenter.z - c.z) || 1) : new THREE.Vector3(Math.sign(loopCenter.x - c.x) || 1, 0, 0);
    if ([8, 10, 11, 12].includes(building)) dir.set(0, 0, 1);
    const span = c.n * CELL + 6;
    const dist = Math.max(36, ((c.horizontal ? span : 30) / (2 * Math.tan((camera.fov * Math.PI) / 360) * Math.min(1, camera.aspect))) * 0.62);
    fly(target.clone().add(dir.multiplyScalar(dist)).add(new THREE.Vector3(0, dist * 0.6, 0)), target);
  };

  let current: SceneState = { visible: new Set(), building: null, unit: null };
  let lastBuilding: number | null = null;

  const update = (state: SceneState) => {
    current = state;
    tiles.forEach((pair, number) => {
      const on = state.visible.has(number);
      pair.forEach((m) => { m.material.opacity = on ? 1 : 0.12; });
      const pin = pins.get(number);
      if (pin) pin.visible = on;
    });
    const c = state.building ? centers.get(state.building) : undefined;
    if (c) {
      ring.visible = true;
      ring.position.set(c.x, 0.12, c.z);
      const s = (c.n * CELL + 3) / 2;
      ring.scale.set(s, s, s);
    } else ring.visible = false;

    const selected = state.unit ? byNumber.get(state.unit) : undefined;
    const pair = selected ? tiles.get(selected.number) : undefined;
    const sc = selected ? centers.get(selected.building) : undefined;
    if (pair && sc) {
      const towardLoop = new THREE.Vector3(loopCenter.x - sc.x, 0, loopCenter.z - sc.z);
      const facing = (m: Tile) => new THREE.Vector3(m.position.x - sc.x, 0, m.position.z - sc.z).dot(towardLoop);
      const front = facing(pair[1]) > facing(pair[0]) ? pair[1] : pair[0];
      pickBox.visible = true;
      pickBox.position.copy(front.position);
      pickBox.rotation.copy(front.rotation);
      pickBox.translateZ(-0.015);
    } else pickBox.visible = false;

    if (state.building && state.building !== lastBuilding) focusBuilding(state.building);
    lastBuilding = state.building;
  };

  const resize = () => {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(width(), height());
    camera.aspect = width() / height();
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  const clock = new THREE.Clock();
  let frameId = 0;
  let motion = true;
  const frame = () => {
    frameId = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (document.visibilityState !== "visible") return;
    for (const c of loopCars) {
      if (motion) c.dist += c.speed * dt;
      const [x, z, r] = loopPoint(c.dist);
      c.mesh.position.set(x, 0, z);
      c.mesh.rotation.y = -r;
    }
    if (tween) {
      tween.k = Math.min(1, tween.k + dt * 1.4);
      const e = tween.k < 0.5 ? 2 * tween.k * tween.k : 1 - Math.pow(-2 * tween.k + 2, 2) / 2;
      camera.position.lerpVectors(tween.p0, tween.p1, e);
      controls.target.lerpVectors(tween.t0, tween.t1, e);
      if (tween.k >= 1) tween = null;
    }
    roofs.forEach((roof, building) => {
      const on = building === current.building;
      roof.material.color.setHex(on ? 0xbfe3d6 : 0xffffff);
      roof.position.y = FLOOR_H * 2 + 0.52 + (on ? 0.35 : 0);
    });
    controls.update();
    renderer.render(scene, camera);
  };
  frame();

  return {
    update,
    home: () => fly(fitHome(), HOME_TARGET.clone()),
    zoom: (factor) => {
      const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
      fly(controls.target.clone().add(offset), controls.target.clone());
    },
    rotate: (angle) => {
      const offset = camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
      fly(controls.target.clone().add(offset), controls.target.clone());
    },
    setMotion: (on) => { motion = on; },
    dispose: () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      controls.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = (obj as THREE.Mesh | THREE.Sprite).material as THREE.Material | THREE.Material[] | undefined;
        const list = Array.isArray(material) ? material : material ? [material] : [];
        for (const m of list) {
          const map = (m as THREE.MeshBasicMaterial).map;
          if (map) map.dispose();
          m.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
