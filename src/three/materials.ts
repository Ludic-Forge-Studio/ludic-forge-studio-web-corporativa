import {
  CanvasTexture,
  Color,
  type Material,
  MeshPhysicalMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector2,
} from "three";

// Texturas de chapa de madera escaneadas de Poly Haven (CC0).
// Todas van con la veta en vertical (eje V) y `size` es lo que mide
// la imagen en la realidad, en metros.
const woods = {
  "Roble natural": { file: "roble", size: 1.83, tint: "#e6dcd3" },
  Nogal: { file: "nogal", size: 1.8, tint: "#b9a49c" },
  "Roble oscuro": { file: "roble-oscuro", size: 1, tint: "#9e8f82" },
} as const;

export type WoodName = keyof typeof woods;
export const woodNames = Object.keys(woods) as WoodName[];

export interface WoodSet {
  material: MeshPhysicalMaterial;
  size: number;
}

const loader = new TextureLoader();
const cache = new Map<string, Promise<WoodSet>>();

function load(url: string, srgb = false): Promise<Texture> {
  return loader.loadAsync(url).then((texture) => {
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.anisotropy = 8;
    if (srgb) texture.colorSpace = SRGBColorSpace;
    return texture;
  });
}

export function loadWood(name: string): Promise<WoodSet> {
  const wood = woods[name as WoodName] ?? woods["Roble natural"];
  const cached = cache.get(wood.file);
  if (cached) return cached;
  const base = "/textures/wood/" + wood.file;
  const promise = Promise.all([
    load(base + "-color.webp", true),
    load(base + "-normal.webp"),
    load(base + "-rough.webp"),
  ]).then(([map, normalMap, roughnessMap]) => {
    // Las UV de las piezas van en metros: la repetición pasa a escala real.
    for (const texture of [map, normalMap, roughnessMap])
      texture.repeat.set(1 / wood.size, 1 / wood.size);
    return {
      size: wood.size,
      // Acabado al aceite con un barniz satinado muy fino por encima.
      material: new MeshPhysicalMaterial({
        map,
        normalMap,
        normalScale: new Vector2(0.6, 0.6),
        roughnessMap,
        roughness: 1,
        color: new Color(wood.tint),
        clearcoat: 0.25,
        clearcoatRoughness: 0.45,
      }),
    };
  });
  cache.set(wood.file, promise);
  return promise;
}

export async function disposeWoods() {
  const sets = await Promise.allSettled(cache.values());
  cache.clear();
  for (const set of sets)
    if (set.status === "fulfilled") disposeMaterial(set.value.material);
}

// Relieve del tapete: ruido de fibras generado en un canvas y pasado a
// mapa de normales, para no descargar otra textura.
function feltNormalMap(): CanvasTexture {
  const size = 256;
  const height = new Float32Array(size * size);
  for (let i = 0; i < height.length; i++) height[i] = Math.random();
  // Dos pasadas de desenfoque suave para que el grano no sea ruido puro.
  for (let pass = 0; pass < 2; pass++) {
    const copy = height.slice();
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            sum +=
              copy[((y + dy + size) % size) * size + ((x + dx + size) % size)];
        height[y * size + x] = sum / 9;
      }
  }
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(size, size);
  const at = (x: number, y: number) =>
    height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const nx = (at(x - 1, y) - at(x + 1, y)) * 6;
      const ny = (at(x, y + 1) - at(x, y - 1)) * 6;
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      image.data[i] = ((nx / length) * 0.5 + 0.5) * 255;
      image.data[i + 1] = ((ny / length) * 0.5 + 0.5) * 255;
      image.data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  context.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(9, 9);
  texture.anisotropy = 8;
  return texture;
}

export function createFelt(color: string): MeshPhysicalMaterial {
  const base = new Color(color);
  return new MeshPhysicalMaterial({
    color: base,
    roughness: 1,
    normalMap: feltNormalMap(),
    normalScale: new Vector2(0.45, 0.45),
    // El brillo aterciopelado del paño en ángulos rasantes.
    sheen: 0.4,
    sheenRoughness: 0.8,
    sheenColor: base.clone().lerp(new Color("#ffffff"), 0.1),
  });
}

export function setFeltColor(material: MeshPhysicalMaterial, color: string) {
  material.color.set(color);
  material.sheenColor.set(color).lerp(new Color("#ffffff"), 0.1);
}

export function disposeMaterial(material: Material) {
  for (const value of Object.values(material))
    if (value && (value as Texture).isTexture) (value as Texture).dispose();
  material.dispose();
}
