import {
  CanvasTexture,
  Group,
  type Material,
  Mesh,
  MeshBasicMaterial,
  type MeshPhysicalMaterial,
  PlaneGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Medidas en metros. Las de la Classic son orientativas, igual que en el catálogo.
export interface ClassicSize {
  length: number;
  width: number;
}

export const classicDefaults: ClassicSize = { length: 1.6, width: 1.0 };

const height = 0.75;
const wall = 0.065; // grosor del marco, lo que se ve como canto superior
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

export interface ClassicTable {
  group: Group;
  lids: Mesh[];
  lidRest: Vector3[];
  lidStack: Vector3[];
  setWood(material: Material): void;
  dispose(): void;
}

export function buildClassic(
  { length, width }: ClassicSize,
  wood: Material,
  felt: MeshPhysicalMaterial,
): ClassicTable {
  const group = new Group();
  const woodMeshes: Mesh[] = [];
  let seed = 1;
  const add = (
    size: [number, number, number],
    x: number,
    y: number,
    z: number,
  ) => {
    const mesh = woodPiece(size, wood, seed++);
    mesh.position.set(x, y, z);
    group.add(mesh);
    woodMeshes.push(mesh);
    return mesh;
  };

  const innerL = length - wall * 2;
  const innerW = width - wall * 2;
  const frameY = height - apron / 2;

  // Marco: dos largueros enteros y dos testeros entre ellos.
  for (const side of [-1, 1]) {
    add([length, apron, wall], 0, frameY, side * (width / 2 - wall / 2));
    add([wall, apron, innerW], side * (length / 2 - wall / 2), frameY, 0);
  }

  // Patas bajo el marco, un poco metidas para marcar una línea de sombra.
  const legH = height - apron;
  const legOffsets: number[][] = [];
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const x = sx * (length / 2 - leg / 2 - legInset);
      const z = sz * (width / 2 - leg / 2 - legInset);
      legOffsets.push([x, z]);
      add([leg, legH + 0.002, leg], x, legH / 2, z);
    }
  const ground = groundShadow(length, width, legOffsets);
  group.add(ground);

  // Fondo del foso y tapete.
  const floorTop = height - vaultDepth;
  add([innerL, board, innerW], 0, floorTop - board / 2, 0);
  const matMesh = new Mesh(
    new RoundedBoxGeometry(innerL - 0.004, 0.004, innerW - 0.004, 2, 0.0015),
    felt,
  );
  felt.map?.dispose();
  felt.map = felt.aoMap = vaultShade(innerL, innerW);
  felt.needsUpdate = true;
  matMesh.position.set(0, floorTop + 0.002, 0);
  matMesh.receiveShadow = true;
  group.add(matMesh);

  // Listones interiores donde descansan las tapas.
  const ledgeY = height - lidThickness - 0.012;
  for (const side of [-1, 1]) {
    add([innerL, 0.024, ledge], 0, ledgeY, side * (innerW / 2 - ledge / 2));
    add(
      [ledge, 0.024, innerW - ledge * 2],
      side * (innerL / 2 - ledge / 2),
      ledgeY,
      0,
    );
  }

  // Tapas de unos 50 cm, enrasadas con el marco.
  const count = Math.max(2, Math.round(innerL / 0.5));
  const gap = 0.003;
  const lidL = innerL / count - gap;
  const lidW = innerW - gap * 2;
  const lids: Mesh[] = [];
  const lidRest: Vector3[] = [];
  const lidStack: Vector3[] = [];
  for (let i = 0; i < count; i++) {
    const x = -innerL / 2 + (innerL / count) * (i + 0.5);
    const lid = add(
      [lidL, lidThickness, lidW],
      x,
      height - lidThickness / 2,
      0,
    );
    lids.push(lid);
    lidRest.push(lid.position.clone());
    // Se apilan en el suelo junto al testero derecho; la primera en salir
    // (la más cercana) queda debajo.
    const order = count - 1 - i;
    lidStack.push(
      new Vector3(
        length / 2 + 0.42,
        lidThickness / 2 + order * (lidThickness + 0.001),
        0,
      ),
    );
  }

  return {
    group,
    lids,
    lidRest,
    lidStack,
    setWood(material) {
      for (const mesh of woodMeshes) mesh.material = material;
    },
    dispose() {
      for (const mesh of [...woodMeshes, matMesh, ground])
        mesh.geometry.dispose();
      (ground.material as MeshBasicMaterial).map?.dispose();
      ground.material.dispose();
    },
  };
}
