<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import {
  CircleGeometry,
  Color,
  DirectionalLight,
  Fog,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  buildClassic,
  classicDefaults,
  type ClassicTable,
} from "./three/classicTable";
import {
  createFelt,
  disposeMaterial,
  disposeWoods,
  loadWood,
  setFeltColor,
} from "./three/materials";

const props = defineProps<{ finish: string; mat: string }>();
const emit = defineEmits<{ unsupported: [] }>();

const host = ref<HTMLDivElement>();
const loading = ref(true);
const open = ref(false);
const length = ref(classicDefaults.length * 100);
const width = ref(classicDefaults.width * 100);
const lidCount = ref(0);

const stage = "#cbc2b6";
let renderer: WebGLRenderer | undefined;
let controls: OrbitControls | undefined;
let resizeObserver: ResizeObserver | undefined;
let frame = 0;
let dirty = true;
let progress = 0; // 0 = tapas puestas, 1 = tapas retiradas
let last = performance.now();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const scene = new Scene();
const camera = new PerspectiveCamera(32, 1.25, 0.1, 40);
const felt = createFelt(props.mat);
const table = shallowRef<ClassicTable>();
let wood: Awaited<ReturnType<typeof loadWood>>["material"] | undefined;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function placeLids() {
  const current = table.value;
  if (!current) return;
  const count = current.lids.length;
  current.lids.forEach((lid, i) => {
    // Salen de una en una, empezando por la más cercana a la pila.
    const order = count - 1 - i;
    const start = (order / count) * 0.55;
    const t = ease(Math.min(1, Math.max(0, (progress - start) / 0.45)));
    const from = current.lidRest[i];
    const to = current.lidStack[i];
    lid.position.lerpVectors(from, to, t);
    lid.position.y += Math.sin(Math.PI * t) * 0.32;
    lid.rotation.z = Math.sin(Math.PI * t) * -0.18;
  });
}

function rebuild() {
  if (!wood) return;
  table.value?.group.removeFromParent();
  table.value?.dispose();
  table.value = buildClassic(
    { length: length.value / 100, width: width.value / 100 },
    wood,
    felt,
  );
  lidCount.value = table.value.lids.length;
  scene.add(table.value.group);
  placeLids();
  dirty = true;
}

function resize() {
  if (!renderer || !host.value) return;
  const { clientWidth, clientHeight } = host.value;
  renderer.setSize(clientWidth, clientHeight, false);
  camera.aspect = clientWidth / clientHeight;
  camera.updateProjectionMatrix();
  dirty = true;
}

function loop() {
  frame = requestAnimationFrame(loop);
  const now = performance.now();
  const elapsed = Math.min(0.1, (now - last) / 1000);
  last = now;
  const target = open.value ? 1 : 0;
  if (progress !== target) {
    // La secuencia completa dura unos dos segundos, o nada si el usuario
    // ha pedido reducir el movimiento.
    const step = reducedMotion.matches ? 1 : elapsed / 2.2;
    progress =
      target > progress
        ? Math.min(target, progress + step)
        : Math.max(target, progress - step);
    placeLids();
    dirty = true;
  }
  if (controls?.update()) dirty = true;
  if (dirty && renderer) {
    renderer.render(scene, camera);
    dirty = false;
  }
}

function resetView() {
  camera.position.set(2.35, 1.75, 2.75);
  controls?.target.set(0.15, 0.5, 0);
  dirty = true;
}

onMounted(async () => {
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: false });
  } catch {
    emit("unsupported");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  host.value!.append(renderer.domElement);

  // Luz de ambiente de una habitación neutra para reflejos creíbles.
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  // En cuanto llega, se cambia por la foto HDR de un estudio real
  // («Photo Studio Loft Hall», Poly Haven, CC0, reducida a 512 × 256):
  // da al barniz reflejos de ventana creíbles y al tapete su color real.
  new HDRLoader()
    .loadAsync("/hdri/estudio.hdr")
    .then((hdr) => {
      if (!renderer) return;
      scene.environment?.dispose();
      scene.environment = pmrem.fromEquirectangular(hdr).texture;
      hdr.dispose();
      pmrem.dispose();
      dirty = true;
    })
    .catch(() => pmrem.dispose());
  scene.background = new Color(stage);
  scene.fog = new Fog(stage, 6, 13);

  // Luz principal cálida, como una ventana lateral, con sombras suaves.
  const sun = new DirectionalLight("#fff3e6", 2.2);
  sun.position.set(-1.4, 5, 1.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -2.2;
  sun.shadow.camera.right = sun.shadow.camera.top = 2.2;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 10;
  sun.shadow.radius = 12;
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.015;
  scene.add(sun, new HemisphereLight("#fff6ea", "#7a6d60", 0.15));

  const floor = new Mesh(
    new CircleGeometry(12, 64),
    new MeshStandardMaterial({ color: "#bdb3a6", roughness: 0.95 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 1.3;
  controls.maxDistance = 6;
  controls.maxPolarAngle = Math.PI / 2 - 0.06;
  resetView();

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host.value!);
  resize();
  loop();

  wood = (await loadWood(props.finish)).material;
  rebuild();
  loading.value = false;
});

watch(
  () => props.finish,
  async (name) => {
    const next = (await loadWood(name)).material;
    if (name !== props.finish) return; // llegó tarde, ya se eligió otro
    wood = next;
    table.value?.setWood(next);
    dirty = true;
  },
);
watch(
  () => props.mat,
  (color) => {
    setFeltColor(felt, color);
    dirty = true;
  },
);
watch([length, width], rebuild);

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  resizeObserver?.disconnect();
  controls?.dispose();
  table.value?.dispose();
  scene.traverse((object) => {
    if (
      object instanceof Mesh &&
      object.material !== felt &&
      object.material !== wood
    ) {
      object.geometry.dispose();
      disposeMaterial(object.material);
    }
  });
  scene.environment?.dispose();
  disposeMaterial(felt);
  void disposeWoods();
  renderer?.dispose();
});
</script>

<template>
  <div class="viewer">
    <div class="viewer-stage">
      <div
        ref="host"
        class="viewer-canvas"
        role="img"
        :aria-label="`Classic en 3D, ${length} × ${width} cm, ${finish} con tapete, ${open ? 'tapas retiradas' : 'tapas puestas'}`"
      ></div>
      <p v-if="loading" class="viewer-loading">Cargando la mesa en 3D…</p>
      <button class="viewer-reset" type="button" @click="resetView">
        Centrar vista
      </button>
    </div>
    <div class="viewer-controls">
      <div class="viewer-modes" role="group" aria-label="Modo de la mesa">
        <button
          type="button"
          :aria-pressed="!open"
          :class="{ active: !open }"
          @click="open = false"
        >
          Modo comedor
        </button>
        <button
          type="button"
          :aria-pressed="open"
          :class="{ active: open }"
          @click="open = true"
        >
          Modo juego
        </button>
      </div>
      <label
        >Largo · {{ length }} cm
        <input
          v-model.number="length"
          type="range"
          min="140"
          max="200"
          step="5"
      /></label>
      <label
        >Ancho · {{ width }} cm
        <input v-model.number="width" type="range" min="90" max="110" step="5"
      /></label>
      <p class="note">
        Arrastra para girar la mesa y usa la rueda o el gesto de pellizco para
        acercarte. {{ lidCount }} tapas de unos
        {{ Math.round((length - 13) / lidCount) }} cm. Prueba en 3D: medidas y
        detalles constructivos pendientes de validar.
      </p>
    </div>
  </div>
</template>

<style scoped>
.viewer-stage {
  position: relative;
  aspect-ratio: 1.25;
  overflow: hidden;
  border-radius: 4px;
  background: #cbc2b6;
  touch-action: none;
}
.viewer-canvas {
  position: absolute;
  inset: 0;
  & :deep(canvas) {
    display: block;
    width: 100%;
    height: 100%;
    cursor: grab;
    &:active {
      cursor: grabbing;
    }
  }
}
.viewer-loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  color: var(--lf-text-ink-soft);
}
.viewer-reset {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  padding: 0.4rem 0.7rem;
  border: 1px solid rgb(42 34 28 / 0.25);
  border-radius: 3px;
  background: rgb(229 222 210 / 0.85);
  color: var(--lf-text-ink);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}
.viewer-controls {
  display: grid;
  gap: 0.8rem;
  margin-top: 1rem;
  & label {
    display: grid;
    gap: 0.35rem;
  }
  & input[type="range"] {
    accent-color: var(--lf-amber);
  }
}
.viewer-modes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--lf-iron-hi);
  border-radius: 3px;
  overflow: hidden;
  & button {
    padding: 0.6rem;
    border: 0;
    background: transparent;
    color: var(--lf-text-soft);
    font: inherit;
    cursor: pointer;
    &.active {
      background: var(--lf-amber);
      color: var(--lf-text-ink);
    }
  }
}
</style>
