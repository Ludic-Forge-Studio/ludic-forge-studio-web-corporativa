import {
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Group,
  LatheGeometry,
  type Material,
  Mesh,
  MeshBasicMaterial,
  type MeshPhysicalMaterial,
  MeshStandardMaterial,
  type Object3D,
  PlaneGeometry,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Mesa paramétrica, en metros. La medida exterior sale del catálogo; el resto
// (alturas, patas, tapas) es de diseño y se ajustará con el prototipo.
export interface TableSize {
  length: number;
  width: number;
}

const height = 0.75;
const wall = 0.1; // ancho del marco: 160 × 100 deja un hueco de 140 × 80
const apron = 0.17; // alto del marco
const leg = 0.085;
const legInset = 0.012; // retranqueo de las patas respecto al marco
const vaultDepth = 0.11; // del canto superior al tapete
const board = 0.018;
const lidThickness = 0.022;
const ledge = 0.022; // listón interior donde apoyan las tapas
const radius = 0.004;

// Oclusión horneada en canvas: sombras de contacto que la luz en tiempo
// real no da (bajo la mesa, al pie de las patas y en las esquinas del foso).
function canvasFor(metersX: number, metersY: number, pxPerMeter: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(metersX * pxPerMeter);
  canvas.height = Math.round(metersY * pxPerMeter);
  return [canvas, canvas.getContext("2d")!] as const;
}

function softRect(
  context: CanvasRenderingContext2D,
  color: string,
  blur: number,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  // Se dibuja fuera del lienzo y solo cae dentro la sombra desenfocada:
  // funciona en todos los navegadores, a diferencia de context.filter.
  context.save();
  context.shadowColor = color;
  context.shadowBlur = blur;
  const away = context.canvas.width + w + blur * 4;
  context.shadowOffsetX = away;
  context.fillStyle = color;
  context.fillRect(x - away, y, w, h);
  context.restore();
}

function groundShadow(length: number, width: number, legOffsets: number[][]) {
  const margin = 0.7;
  const scale = 160;
  const [canvas, context] = canvasFor(
    length + margin * 2,
    width + margin * 2,
    scale,
  );
  const px = (meters: number) => meters * scale;
  softRect(
    context,
    "rgba(28,20,14,0.5)",
    px(0.3),
    px(margin + 0.08),
    px(margin + 0.08),
    px(length - 0.16),
    px(width - 0.16),
  );
  for (const [x, z] of legOffsets) {
    const cx = px(margin + length / 2 + x);
    const cz = px(margin + width / 2 + z);
    softRect(
      context,
      "rgba(16,10,6,0.85)",
      px(0.045),
      cx - px(0.055),
      cz - px(0.055),
      px(0.11),
      px(0.11),
    );
  }
  const texture = new CanvasTexture(canvas);
  const mesh = new Mesh(
    new PlaneGeometry(length + margin * 2, width + margin * 2),
    new MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.001;
  mesh.renderOrder = 1;
  return mesh;
}

function vaultShade(length: number, width: number) {
  const scale = 300;
  const [canvas, context] = canvasFor(length, width, scale);
  context.fillStyle = "#4a4a4a";
  context.fillRect(0, 0, canvas.width, canvas.height);
  const inset = 0.06 * scale;
  softRect(
    context,
    "#ffffff",
    0.16 * scale,
    inset,
    inset,
    canvas.width - inset * 2,
    canvas.height - inset * 2,
  );
  return new CanvasTexture(canvas);
}

type Axis = 0 | 1 | 2;

// UV en metros con la veta siguiendo el lado largo de cada pieza.
// Cada pieza arranca en un punto distinto de la textura para que no se repita.
function woodPiece(
  size: [number, number, number],
  material: Material,
  seed: number,
): Mesh {
  const geometry = new RoundedBoxGeometry(
    ...size,
    3,
    Math.min(radius, Math.min(...size) / 2.5),
  );
  const grain = size.indexOf(Math.max(...size)) as Axis;
  const position = geometry.attributes.position;
  const normal = geometry.attributes.normal;
  const uv = geometry.attributes.uv;
  const offsetU = (Math.sin(seed * 12.9898) * 43758.5453) % 1;
  const offsetV = (Math.sin(seed * 78.233) * 12345.6789) % 1;
  for (let i = 0; i < position.count; i++) {
    const p = [position.getX(i), position.getY(i), position.getZ(i)];
    const n = [normal.getX(i), normal.getY(i), normal.getZ(i)].map(Math.abs);
    const facing = n.indexOf(Math.max(...n)) as Axis;
    const across = ([0, 1, 2] as Axis[]).filter(
      (a) => a !== facing && a !== grain,
    );
    const [u, v] =
      facing === grain
        ? ([0, 1, 2] as Axis[]).filter((a) => a !== facing).map((a) => p[a])
        : [p[across[0]], p[grain]];
    uv.setXY(i, u + offsetU * 3, v + offsetV * 3);
  }
  uv.needsUpdate = true;
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

export interface TablePart {
  id: "tapas" | "tapete" | "marco" | "fondo" | "patas";
  /** Cuánto sube al despiezar la mesa. */
  lift: number;
  objects: Object3D[];
}
export interface TableModel {
  group: Group;
  lids: Mesh[];
  lidRest: Vector3[];
  /** Dónde acaban las tapas quitadas y con qué giro. */
  lidAway: { position: Vector3; turn: number }[];
  parts: TablePart[];
  setPieces(slugs: string[]): void;
  setEngraving(text: string): void;
  dispose(): void;
}

const flat = (color: string, roughness = 0.7) =>
  new MeshStandardMaterial({ color, roughness });

export function buildTable(
  { length, width }: TableSize,
  wood: Material,
  felt: MeshPhysicalMaterial,
): TableModel {
  const group = new Group();
  let seed = 1;
  const add = (
    size: [number, number, number],
    x: number,
    y: number,
    z: number,
    parent: Object3D = group,
  ) => {
    const mesh = woodPiece(size, wood, seed++);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  const innerL = length - wall * 2;
  const innerW = width - wall * 2;
  const frameY = height - apron / 2;
  const frame = new Group();
  const legs = new Group();
  group.add(frame, legs);

  // Marco: dos largueros enteros y dos testeros entre ellos.
  for (const side of [-1, 1]) {
    add([length, apron, wall], 0, frameY, side * (width / 2 - wall / 2), frame);
    add(
      [wall, apron, innerW],
      side * (length / 2 - wall / 2),
      frameY,
      0,
      frame,
    );
  }
  // El carril: una ranura en el canto, a lo largo de los dos lados largos.
  const slot = flat("#170e07", 1);
  for (const side of [-1, 1]) {
    const groove = new Mesh(
      new RoundedBoxGeometry(length - 0.2, 0.022, 0.004, 2, 0.0019),
      slot,
    );
    groove.position.set(0, height - 0.07, side * (width / 2 - 0.0012));
    frame.add(groove);
  }

  // Patas bajo el marco, un poco metidas para marcar una línea de sombra.
  const legH = height - apron;
  const legOffsets: number[][] = [];
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const x = sx * (length / 2 - leg / 2 - legInset);
      const z = sz * (width / 2 - leg / 2 - legInset);
      legOffsets.push([x, z]);
      add([leg, legH + 0.002, leg], x, legH / 2, z, legs);
    }
  const ground = groundShadow(length, width, legOffsets);
  group.add(ground);

  // Fondo del hueco y tapete.
  const floorTop = height - vaultDepth;
  const base = add([innerL, board, innerW], 0, floorTop - board / 2, 0);
  const matMesh = new Mesh(
    new RoundedBoxGeometry(innerL - 0.004, 0.005, innerW - 0.004, 2, 0.0015),
    felt,
  );
  felt.map?.dispose();
  felt.map = felt.aoMap = vaultShade(innerL, innerW);
  felt.needsUpdate = true;
  matMesh.position.set(0, floorTop + 0.0025, 0);
  matMesh.castShadow = matMesh.receiveShadow = true;
  group.add(matMesh);

  // Listones interiores donde descansan las tapas.
  const ledgeY = height - lidThickness - 0.012;
  for (const side of [-1, 1]) {
    add(
      [innerL, 0.024, ledge],
      0,
      ledgeY,
      side * (innerW / 2 - ledge / 2),
      frame,
    );
    add(
      [ledge, 0.024, innerW - ledge * 2],
      side * (innerL / 2 - ledge / 2),
      ledgeY,
      0,
      frame,
    );
  }

  // Tapas de unos 45 cm, enrasadas con el marco.
  const count = Math.max(2, Math.round(innerL / 0.47));
  const gap = 0.003;
  const lidL = innerL / count - gap;
  const lids: Mesh[] = [];
  const lidRest: Vector3[] = [];
  const lidAway: TableModel["lidAway"] = [];
  for (let i = 0; i < count; i++) {
    const lid = add(
      [lidL, lidThickness, innerW - gap * 2],
      -innerL / 2 + (innerL / count) * (i + 0.5),
      height - lidThickness / 2,
      0,
    );
    lids.push(lid);
    lidRest.push(lid.position.clone());
  }

  // Lo que se añade: piezas del carril, bandeja de dados y guardatapas.
  const extras = new Group();
  frame.add(extras);
  const loose = new Group();
  group.add(loose);
  const cards = ["#963f36", "#345b78", "#42664d", "#bf8144"].map((c) =>
    flat(c),
  );
  const paper = flat("#ece4d4", 0.9);
  const mug = flat("#2d2926", 0.35);
  const tokens = flat("#bf8144", 0.5);
  mug.side = DoubleSide;
  const materials = [slot, paper, mug, tokens, ...cards];
  const simple = (
    geometry: ConstructorParameters<typeof Mesh>[0],
    material: Material,
    parent: Object3D,
    x: number,
    y: number,
    z: number,
  ) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const tray = (
    parent: Object3D,
    [w, h, d]: [number, number, number],
    x: number,
    y: number,
    z: number,
  ) => {
    const t = 0.012;
    add([w, t, d], x, y - h / 2 + t / 2, z, parent);
    for (const s of [-1, 1]) {
      add([w, h, t], x, y, z + s * (d / 2 - t / 2), parent);
      add([t, h, d - t * 2], x + s * (w / 2 - t / 2), y, z, parent);
    }
  };
  const railY = height - 0.07;
  const railZ = width / 2;
  const makers: Record<string, () => void> = {
    bandejas() {
      const x = -length * 0.3;
      tray(extras, [0.24, 0.05, 0.13], x, railY, railZ + 0.067);
      for (let i = 0; i < 5; i++)
        simple(
          new CylinderGeometry(0.013, 0.013, 0.006, 20),
          i % 2 ? tokens : cards[i % 4],
          extras,
          x - 0.07 + i * 0.034,
          railY - 0.01,
          railZ + 0.05 + (i % 3) * 0.02,
        );
    },
    portacartas() {
      const x = 0;
      add([0.27, 0.035, 0.05], x, railY + 0.005, railZ + 0.027, extras);
      cards.forEach((material, i) => {
        const card = new Group();
        const back = new Mesh(
          new RoundedBoxGeometry(0.058, 0.09, 0.0015, 2, 0.0006),
          paper,
        );
        const face = new Mesh(new PlaneGeometry(0.046, 0.076), material);
        face.position.z = 0.0009;
        back.castShadow = true;
        card.add(back, face);
        card.position.set(x - 0.096 + i * 0.064, railY + 0.056, railZ + 0.02);
        card.rotation.x = -0.24;
        extras.add(card);
      });
    },
    posavasos() {
      const x = length * 0.27;
      const ring = new LatheGeometry(
        [
          [0.041, 0],
          [0.058, 0],
          [0.058, 0.02],
          [0.041, 0.02],
          [0.041, 0],
        ].map(([r, y]) => new Vector2(r, y)),
        40,
      );
      simple(ring, wood, extras, x, railY - 0.01, railZ + 0.062);
      simple(
        new LatheGeometry(
          [
            [0, 0],
            [0.036, 0],
            [0.039, 0.09],
            [0.035, 0.09],
            [0.033, 0.006],
            [0, 0.006],
          ].map(([r, y]) => new Vector2(r, y)),
          36,
        ),
        mug,
        extras,
        x,
        railY - 0.035,
        railZ + 0.062,
      );
    },
    "tablero-de-jugador"() {
      const x = length * 0.4 - 0.13;
      add([0.32, 0.016, 0.24], -x, railY + 0.012, -railZ - 0.12, extras);
      simple(
        new RoundedBoxGeometry(0.21, 0.001, 0.15, 1, 0.0004),
        paper,
        extras,
        -x,
        railY + 0.021,
        -railZ - 0.12,
      );
    },
    "bandeja-de-dados"() {
      const y = floorTop + 0.006;
      const x = innerL * 0.32;
      const wallRing = new CylinderGeometry(0.11, 0.11, 0.04, 8, 1, true);
      const inside = new CylinderGeometry(0.098, 0.098, 0.04, 8, 1, true);
      const side = (wood as MeshPhysicalMaterial).clone();
      side.side = DoubleSide;
      materials.push(side as unknown as MeshStandardMaterial);
      simple(wallRing, side, loose, x, y + 0.02, 0);
      simple(inside, side, loose, x, y + 0.02, 0);
      const rim = new LatheGeometry(
        [new Vector2(0.098, 0), new Vector2(0.11, 0)],
        8,
      );
      simple(rim, side, loose, x, y + 0.04, 0);
      simple(
        new CylinderGeometry(0.098, 0.098, 0.004, 8),
        cards[0],
        loose,
        x,
        y + 0.003,
        0,
      );
      for (const [dx, dz, r] of [
        [-0.03, 0.01, 0.4],
        [0.025, -0.025, 1.1],
      ]) {
        const die = simple(
          new RoundedBoxGeometry(0.018, 0.018, 0.018, 3, 0.003),
          paper,
          loose,
          x + dx,
          y + 0.014,
          dz,
        );
        die.rotation.y = r;
      }
    },
    "guardatapas-vertical"() {
      const x = length / 2 + 0.42;
      const w = count * 0.06 + 0.06;
      add([w, 0.02, 0.46], x, 0.012, 0, loose);
      for (const s of [-1, 1]) add([w, 0.13, 0.02], x, 0.075, s * 0.22, loose);
    },
  };

  function clearGroup(parent: Group) {
    parent.traverse((object) => {
      if (object instanceof Mesh) object.geometry.dispose();
    });
    parent.clear();
  }
  function setPieces(slugs: string[]) {
    clearGroup(extras);
    clearGroup(loose);
    for (const slug of slugs) makers[slug]?.();
    const standing = slugs.includes("guardatapas-vertical");
    lidAway.length = 0;
    for (let i = 0; i < count; i++) {
      const order = count - 1 - i;
      lidAway.push(
        standing
          ? {
              position: new Vector3(
                length / 2 + 0.42 + (order - (count - 1) / 2) * 0.06,
                lidL / 2 + 0.024,
                0,
              ),
              turn: Math.PI / 2,
            }
          : {
              position: new Vector3(
                length / 2 + 0.45,
                lidThickness / 2 + order * (lidThickness + 0.001),
                0,
              ),
              turn: 0,
            },
      );
    }
  }
  setPieces([]);

  // Grabado en el marco, en el lado de quien mira.
  let engraving: Mesh<PlaneGeometry, MeshBasicMaterial> | undefined;
  function setEngraving(text: string) {
    if (engraving) {
      engraving.geometry.dispose();
      engraving.material.map?.dispose();
      engraving.material.dispose();
      engraving.removeFromParent();
      engraving = undefined;
    }
    if (!text.trim()) return;
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 160;
    const context = canvas.getContext("2d")!;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "700 108px Grenze, Georgia, serif";
    // Un filo de luz abajo y el quemado encima: parece hundido.
    context.fillStyle = "rgba(255,226,180,.55)";
    context.fillText(text, 1024, 85, 1960);
    context.fillStyle = "rgba(48,24,8,.92)";
    context.fillText(text, 1024, 82, 1960);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    const plane = Math.min(length - 0.2, 1.28);
    engraving = new Mesh(
      new PlaneGeometry(plane, plane / 12.8),
      new MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    );
    engraving.rotation.x = -Math.PI / 2;
    engraving.position.set(0, height + 0.0008, width / 2 - wall / 2);
    frame.add(engraving);
  }

  return {
    group,
    lids,
    lidRest,
    lidAway,
    parts: [
      { id: "tapas", lift: 0.78, objects: [] },
      { id: "tapete", lift: 0.5, objects: [matMesh, loose] },
      { id: "marco", lift: 0.24, objects: [frame] },
      { id: "fondo", lift: 0.1, objects: [base] },
      { id: "patas", lift: 0, objects: [legs] },
    ],
    setPieces,
    setEngraving,
    dispose() {
      setEngraving("");
      group.traverse((object) => {
        if (object instanceof Mesh) object.geometry.dispose();
      });
      const shadow = ground.material as MeshBasicMaterial;
      shadow.map?.dispose();
      shadow.dispose();
      for (const material of materials) material.dispose();
    },
  };
}
