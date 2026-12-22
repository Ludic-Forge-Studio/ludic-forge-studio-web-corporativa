<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  shallowRef,
  watch,
} from "vue";
import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  type MeshPhysicalMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { Size } from "../data/catalog";
import {
  clamp,
  easeInOut,
  prefersReducedMotion,
} from "../composables/useScroll";
import {
  createFelt,
  disposeMaterial,
  loadWood,
  setFeltColor,
} from "../three/materials";
import { buildTable, type TableModel } from "../three/tableModel";

const props = withDefaults(
  defineProps<{
    outer: Size;
    felt: string;
    label: string;
    open?: boolean;
    /** 0 montada, 1 despiezada. */
    explode?: number;
    pieces?: string[];
    engraving?: string;
    /** Se puede girar con el ratón o el dedo. */
    orbit?: boolean;
    names?: boolean;
  }>(),
  { explode: 0, pieces: () => [], engraving: "", orbit: false },
);

const host = ref<HTMLDivElement>();
const state = ref<"loading" | "ready" | "failed">("loading");
const partNames: Record<string, string> = {
  tapas: "Tapas",
  tapete: "Tapete de neopreno",
  marco: "Marco con el carril",
  fondo: "Fondo de abedul",
  patas: "Patas macizas",
};
const tags = reactive<Record<string, { x: number; y: number }>>({});

let renderer: WebGLRenderer | undefined;
let controls: OrbitControls | undefined;
let resizer: ResizeObserver | undefined;
let watcher: IntersectionObserver | undefined;
let frame = 0;
let dirty = true;
let opened = props.open ? 1 : 0;
let last = 0;
let gone = false;
const scene = new Scene();
const camera = new PerspectiveCamera(30, 1.4, 0.1, 40);
const felt = createFelt(props.felt);
const model = shallowRef<TableModel>();
let wood: MeshPhysicalMaterial | undefined;

function pose() {
  const table = model.value;
  if (!table) return;
  const lift = easeInOut(clamp(props.explode));
  for (const part of table.parts)
    for (const object of part.objects) {
      object.userData.y ??= object.position.y;
      object.position.y = object.userData.y + part.lift * lift;
    }
  const count = table.lids.length;
  table.lids.forEach((lid, i) => {
    // Salen de una en una, empezando por la más cercana a la pila.
    const start = ((count - 1 - i) / count) * 0.55;
    const t = easeInOut(clamp((opened - start) / 0.45));
    const away = table.lidAway[i];
    lid.position.lerpVectors(table.lidRest[i], away.position, t);
    lid.position.y +=
      Math.sin(Math.PI * t) * 0.34 +
      (table.parts[0].lift + i * 0.05) * lift * (1 - t);
    lid.rotation.z = away.turn * t - Math.sin(Math.PI * t) * 0.16;
  });
  dirty = true;
}

function frameCamera() {
  const [length, width] = props.outer;
  const reach = Math.max(length, width * 1.15) / 160;
  const wide = props.orbit || props.open ? 0.28 : 0;
  const narrow = camera.aspect < 1 ? 1.18 / Math.max(0.62, camera.aspect) : 1;
  camera.position
    .set(2.15, 2.05, 3.5)
    .multiplyScalar(
      reach * narrow * (props.names ? 1.22 : props.orbit ? 1.14 : 1.04),
    );
  const target = new Vector3(wide * reach * 0.6, props.names ? 0.72 : 0.42, 0);
  camera.lookAt(target);
  controls?.target.copy(target);
  controls?.update();
  dirty = true;
}

function rebuild() {
  if (!wood) return;
  model.value?.group.removeFromParent();
  model.value?.dispose();
  const [length, width] = props.outer;
  model.value = buildTable(
    { length: length / 100, width: width / 100 },
    wood,
    felt,
  );
  model.value.setPieces(props.pieces);
  model.value.setEngraving(props.engraving);
  scene.add(model.value.group);
  frameCamera();
  pose();
}

function resize() {
  if (!renderer || !host.value) return;
  const { clientWidth, clientHeight } = host.value;
  if (!clientWidth || !clientHeight) return;
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
  if (!props.orbit) frameCamera();
  dirty = true;
}

const point = new Vector3();
function placeTags() {
  if (!props.names || !model.value) return;
  const [length, width] = props.outer;
  const heights: Record<string, number> = {
    tapas: 0.75,
    tapete: 0.64,
    marco: 0.68,
    fondo: 0.63,
    patas: 0.25,
  };
  const lift = easeInOut(clamp(props.explode));
  for (const part of model.value.parts) {
    // En vertical, dos etiquetas a cada lado para que no se pisen.
    const left =
      part.id === "fondo" || (camera.aspect < 1 && part.id === "tapete");
    point
      .set(
        length / 200 - (left ? length / 100 - 0.3 : 0.02),
        heights[part.id] + part.lift * lift,
        width / 200,
      )
      .project(camera);
    tags[part.id] = { x: (point.x + 1) * 50, y: (1 - point.y) * 50 };
  }
}

function loop(now: number) {
  frame = requestAnimationFrame(loop);
  const elapsed = Math.min(0.1, (now - last) / 1000);
  last = now;
  const goal = props.open ? 1 : 0;
  if (opened !== goal) {
    const step = prefersReducedMotion() ? 1 : elapsed / 2;
    opened =
      goal > opened
        ? Math.min(goal, opened + step)
        : Math.max(goal, opened - step);
    pose();
  }
  if (controls?.update()) dirty = true;
  if (dirty && renderer) {
    renderer.render(scene, camera);
    placeTags();
    dirty = false;
  }
}

async function start() {
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    state.value = "failed";
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);
  host.value!.append(renderer.domElement);

  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  // Reflejos de un estudio real («Photo Studio Loft Hall», Poly Haven, CC0).
  new HDRLoader()
    .loadAsync("/hdri/estudio.hdr")
    .then((hdr) => {
      if (!gone) {
        scene.environment?.dispose();
        scene.environment = pmrem.fromEquirectangular(hdr).texture;
        dirty = true;
      }
      hdr.dispose();
    })
    .catch(() => {})
    .finally(() => pmrem.dispose());

  const sun = new DirectionalLight("#fff0dc", 2.3);
  sun.position.set(-1.6, 5, 1.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -2.4;
  sun.shadow.camera.right = sun.shadow.camera.top = 2.4;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 10;
  sun.shadow.radius = 12;
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.015;
  scene.add(sun, new HemisphereLight("#fff6ea", "#7a6d60", 0.15));
  const floor = new Mesh(
    new PlaneGeometry(14, 14),
    new ShadowMaterial({ color: "#000000", opacity: 0.5 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  if (props.orbit) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    // En el móvil, deslizar en vertical sigue moviendo la página.
    renderer.domElement.style.touchAction = "pan-y";
  }
  resizer = new ResizeObserver(resize);
  resizer.observe(host.value!);
  try {
    [wood] = await Promise.all([
      loadWood(),
      document.fonts.load("700 100px Grenze"),
    ]);
  } catch {
    state.value = "failed";
    return;
  }
  if (gone) return disposeMaterial(wood);
  resize();
  rebuild();
  state.value = "ready";
}

onMounted(() => {
  // Se carga al acercarse y solo pinta mientras se ve.
  let started = false;
  watcher = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        void start();
      }
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    { rootMargin: "300px" },
  );
  watcher.observe(host.value!);
});

watch(() => props.outer, rebuild);
watch(() => props.explode, pose);
watch(
  () => props.felt,
  (color) => {
    setFeltColor(felt, color);
    dirty = true;
  },
);
watch(
  () => props.pieces,
  (slugs) => {
    model.value?.setPieces(slugs);
    pose();
  },
);
watch(
  () => props.engraving,
  (text) => {
    model.value?.setEngraving(text);
    dirty = true;
  },
);

onBeforeUnmount(() => {
  gone = true;
  cancelAnimationFrame(frame);
  watcher?.disconnect();
  resizer?.disconnect();
  controls?.dispose();
  model.value?.group.removeFromParent();
  model.value?.dispose();
  scene.environment?.dispose();
  disposeMaterial(felt);
  if (wood) disposeMaterial(wood);
  renderer?.dispose();
});
</script>

<template>
  <div class="three" :class="{ orbit }">
    <div ref="host" class="canvas" role="img" :aria-label="label"></div>
    <p v-if="state === 'loading'" class="note">Cargando la mesa en 3D…</p>
    <div v-else-if="state === 'failed'" class="fallback">
      <slot name="fallback">
        <p>Tu navegador no puede mostrar la mesa en 3D.</p>
      </slot>
    </div>
    <template v-if="names && state === 'ready'">
      <span
        v-for="(tag, id) in tags"
        :key="id"
        class="part"
        :style="{
          left: tag.x + '%',
          top: tag.y + '%',
          opacity: clamp((explode - 0.35) * 3),
        }"
        >{{ partNames[id] }}</span
      >
    </template>
  </div>
</template>

<style scoped>
/* Sin peso, para que cada página coloque el visor donde quiera */
:where(.three) {
  position: relative;
}
.canvas {
  position: absolute;
  inset: 0;
  & :deep(canvas) {
    width: 100%;
    height: 100%;
  }
}
.orbit .canvas {
  cursor: grab;
  &:active {
    cursor: grabbing;
  }
}
.note,
.fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  max-width: none;
  text-align: center;
}
.part {
  position: absolute;
  translate: 0.9rem -50%;
  padding: 0.12rem 0.55rem;
  border-radius: 3px;
  background: rgb(20 17 15 / 0.86);
  color: var(--parch);
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  &::before {
    content: "";
    position: absolute;
    right: 100%;
    top: 50%;
    width: 0.9rem;
    border-top: 2px solid var(--amber);
  }
}
@media (width <= 700px) {
  .part {
    translate: -50% -50%;
    font-size: 0.8rem;
    &::before {
      display: none;
    }
  }
}
</style>
