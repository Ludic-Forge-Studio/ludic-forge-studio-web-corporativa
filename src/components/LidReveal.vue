<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { prefersReducedMotion } from "../composables/useScroll";
import Btn from "./LidButton.vue";

// Dos fotos con la misma cámara. Cada tapa es un trozo de la foto cerrada,
// recortado con la perspectiva del tablero (coordenadas de 1280 × 720).
const polygon = (points: [number, number][]) =>
  `polygon(${points
    .map(([x, y]) => `${(x / 12.8).toFixed(2)}% ${(y / 7.2).toFixed(2)}%`)
    .join(",")})`;
const shapes = [
  polygon([
    [228, 140],
    [500, 140],
    [479, 403],
    [160, 403],
  ]),
  // La del medio lleva una planta que sobresale: su recorte va en la imagen y
  // esto solo marca dónde se puede coger.
  polygon([
    [500, 140],
    [548, 140],
    [548, 88],
    [722, 88],
    [722, 140],
    [774, 140],
    [799, 403],
    [479, 403],
  ]),
  polygon([
    [774, 140],
    [1046, 140],
    [1118, 403],
    [799, 403],
  ]),
];
const names = ["izquierda", "del medio", "derecha"];
const lids = reactive(
  shapes.map((clip) => ({ clip, x: 0, y: 0, off: false, held: false })),
);
const removed = computed(() => lids.filter((lid) => lid.off).length);
const stage = ref<HTMLElement>();
let grab = { x: 0, y: 0 };

function takeOff(index: number, x = 0, y = 0) {
  const lid = lids[index];
  const reach = Math.hypot(x, y) || 1;
  const direction =
    x || y
      ? [x / reach, y / reach]
      : [
          [-0.9, -0.4],
          [0.1, -1],
          [0.9, -0.4],
        ][index];
  lid.x = direction[0] * 70;
  lid.y = direction[1] * 70;
  lid.off = true;
  lid.held = false;
}
function down(event: PointerEvent, index: number) {
  if (lids[index].off) return;
  grab = { x: event.clientX, y: event.clientY };
  lids[index].held = true;
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
}
function move(event: PointerEvent, index: number) {
  const lid = lids[index];
  if (!lid.held) return;
  const { width, height } = stage.value!.getBoundingClientRect();
  lid.x = ((event.clientX - grab.x) / width) * 100;
  lid.y = ((event.clientY - grab.y) / height) * 100;
}
function up(index: number) {
  const lid = lids[index];
  if (!lid.held) return;
  lid.held = false;
  const reach = Math.hypot(lid.x, lid.y);
  // Un toque sin arrastrar también quita la tapa.
  if (reach > 9) takeOff(index, lid.x, lid.y);
  else if (reach < 1) takeOff(index);
  else lid.x = lid.y = 0;
}
function next() {
  const index = lids.findIndex((lid) => !lid.off);
  if (index >= 0) takeOff(index);
}
function reset() {
  for (const lid of lids) Object.assign(lid, { x: 0, y: 0, off: false });
}
const still = prefersReducedMotion();
</script>

<template>
  <div class="reveal">
    <div ref="stage" class="stage">
      <img
        src="/images/hero-transformacion-final.jpg"
        alt="Classic abierta, con una partida montada en el hueco y las piezas puestas en el carril"
        width="1280"
        height="720"
        loading="lazy"
      />
      <button
        v-for="(lid, i) in lids"
        :key="i"
        type="button"
        class="lid"
        :class="{ plant: i === 1, off: lid.off, held: lid.held, still }"
        :style="{ '--clip': lid.clip, '--x': lid.x, '--y': lid.y }"
        :disabled="lid.off"
        :aria-label="`Quitar la tapa ${names[i]}`"
        @pointerdown="down($event, i)"
        @pointermove="move($event, i)"
        @pointerup="up(i)"
        @pointercancel="up(i)"
        @keydown.enter.prevent="takeOff(i)"
        @keydown.space.prevent="takeOff(i)"
      >
        <i></i>
      </button>
      <span class="design-tag">Imagen de diseño</span>
    </div>
    <div class="row">
      <Btn v-if="removed < 3" @click="next">Quitar una tapa</Btn>
      <Btn v-else variant="quiet" @click="reset">Volver a taparla</Btn>
      <p aria-live="polite">
        {{
          [
            "Tres tapas, y encima se come. Cógelas y arrástralas.",
            "Una fuera. El tapete está más bajo que el canto.",
            "Queda una. Si sois dos, así ya se puede jugar.",
            "La partida entera. Y así se queda hasta el próximo día.",
          ][removed]
        }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  & img {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
    user-select: none;
  }
}
.lid {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  background: none;
  pointer-events: none;
  translate: calc(var(--x) * 1%) calc(var(--y) * 1%);
  filter: drop-shadow(0 6px 5px rgb(20 10 4 / 0.35));
  transition:
    translate 700ms var(--ease),
    opacity 420ms 120ms,
    scale 500ms var(--ease);
  & i {
    position: absolute;
    inset: 0;
    background: url("/images/hero-transformacion-inicio.jpg") center / cover;
    clip-path: var(--clip);
    pointer-events: auto;
    cursor: grab;
    touch-action: none;
  }
  &.plant i {
    background-image: url("/images/tapa-del-medio.webp");
  }
  &:hover:not(.off, .held) {
    translate: calc(var(--x) * 1%) calc(var(--y) * 1% - 6px);
  }
  &.held {
    z-index: 2;
    scale: 1.02;
    transition: scale 300ms var(--ease);
    filter: drop-shadow(0 26px 18px rgb(20 10 4 / 0.55));
    & i {
      cursor: grabbing;
    }
  }
  &.off {
    opacity: 0;
    & i {
      pointer-events: none;
    }
  }
  &.still {
    transition: none;
  }
  &:focus-visible {
    outline: none;
    & i {
      box-shadow: inset 0 0 0 999px rgb(217 153 90 / 0.4);
    }
  }
}
.row {
  margin-top: 1.25rem;
  gap: 1rem 1.5rem;
}
</style>
