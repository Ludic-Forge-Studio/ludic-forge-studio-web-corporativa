<script setup lang="ts">
import { computed } from "vue";
import type { Size } from "../data/catalog";
// Mesa vista desde arriba y a escala: 1 unidad = 1 cm. El que la usa fija
// `--u` con lo que mide un centímetro en pantalla.
const props = withDefaults(
  defineProps<{
    outer: Size;
    inner: Size;
    felt?: string;
    /** Avance de cada tapa: 0 puesta, 1 fuera. Sin valor, la mesa va abierta. */
    lids?: number[];
    /** Sillas por lado: arriba, derecha, abajo, izquierda. */
    chairs?: readonly [number, number, number, number];
    /** Las tapas quitadas se apilan a la derecha o debajo. */
    stack?: "right" | "bottom";
  }>(),
  {
    felt: "var(--forest)",
    lids: undefined,
    chairs: () => [0, 0, 0, 0],
    stack: "right",
  },
);
const seats = computed(() => {
  const [length, width] = props.outer;
  const [top, right, bottom, left] = props.chairs;
  const spread = (count: number, size: number) =>
    Array.from({ length: count }, (_, i) => (size / count) * (i + 0.5));
  return [
    ...spread(top, length).map((x) => ({ x, y: -14, turn: 0 })),
    ...spread(bottom, length).map((x) => ({ x, y: width + 14, turn: 180 })),
    ...spread(left, width).map((y) => ({ x: -14, y, turn: -90 })),
    ...spread(right, width).map((y) => ({ x: length + 14, y, turn: 90 })),
  ];
});
const lidStyle = (progress: number, index: number, count: number) => {
  const width = props.inner[0] / count;
  const x = width * index;
  const [length, depth] = props.outer;
  const margin = (length - props.inner[0]) / 2;
  const away =
    props.stack === "right"
      ? { x: length - margin - x + 16 + index * 3, y: index * 2 }
      : { x: (props.inner[0] - width) / 2 - x + index * 3, y: depth + 8 };
  const lift = Math.sin(Math.PI * progress);
  return {
    left: `calc(${x} * var(--u))`,
    width: `calc(${width} * var(--u))`,
    transform: `translate(calc(${away.x * progress} * var(--u)), calc(${away.y * progress} * var(--u))) rotate(${progress * (3 - index * 2.5)}deg) scale(${1 + lift * 0.05})`,
    "--lift": lift + progress * 0.35,
  };
};
</script>

<template>
  <div
    class="top"
    :style="{
      '--l': outer[0],
      '--w': outer[1],
      '--il': inner[0],
      '--iw': inner[1],
      '--felt': felt,
    }"
  >
    <i
      v-for="(seat, i) in seats"
      :key="i"
      class="chair"
      :style="{
        left: `calc(${seat.x} * var(--u))`,
        top: `calc(${seat.y} * var(--u))`,
        rotate: `${seat.turn}deg`,
      }"
    ></i>
    <div class="frame">
      <i class="side a"></i><i class="side b"></i>
      <div class="well">
        <slot />
        <i class="shade"></i>
        <div v-if="$slots.under" class="under"><slot name="under" /></div>
        <div
          v-for="(lid, i) in lids ?? []"
          :key="i"
          class="lid"
          :style="lidStyle(lid, i, lids!.length)"
        >
          <slot name="lid" :index="i" />
        </div>
        <slot name="top" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.top {
  position: relative;
  flex: none;
  width: calc(var(--l) * var(--u));
  height: calc(var(--w) * var(--u));
}
.frame {
  position: absolute;
  inset: 0;
  border-radius: calc(1.6 * var(--u));
  background: #c49564 var(--plank) 0 0 / calc(170 * var(--u));
  box-shadow:
    inset 0 0 0 1px rgb(70 40 15 / 0.45),
    inset 0 calc(0.7 * var(--u)) 0 rgb(255 236 205 / 0.35),
    calc(2 * var(--u)) calc(5 * var(--u)) calc(11 * var(--u)) rgb(0 0 0 / 0.5);
}
.side {
  position: absolute;
  inset-block: 0;
  width: calc((var(--l) - var(--il)) / 2 * var(--u));
  background: #c49564 var(--plank-v) 0 0 / calc(170 * var(--u));
  &.a {
    left: 0;
    border-radius: calc(1.6 * var(--u)) 0 0 calc(1.6 * var(--u));
    clip-path: polygon(
      0 0,
      100% calc((var(--w) - var(--iw)) / 2 * var(--u)),
      100% calc(100% - (var(--w) - var(--iw)) / 2 * var(--u)),
      0 100%
    );
  }
  &.b {
    right: 0;
    border-radius: 0 calc(1.6 * var(--u)) calc(1.6 * var(--u)) 0;
    clip-path: polygon(
      100% 0,
      0 calc((var(--w) - var(--iw)) / 2 * var(--u)),
      0 calc(100% - (var(--w) - var(--iw)) / 2 * var(--u)),
      100% 100%
    );
  }
}
.well {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--il) * var(--u));
  height: calc(var(--iw) * var(--u));
  translate: -50% -50%;
  background: var(--felt) var(--felt-noise);
  transition: background-color 400ms;
}
.shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow:
    inset 0 0 0 1px rgb(20 12 6 / 0.7),
    inset calc(1.5 * var(--u)) calc(3.5 * var(--u)) calc(6 * var(--u))
      rgb(0 0 0 / 0.55),
    inset 0 0 calc(3 * var(--u)) rgb(0 0 0 / 0.4);
}
.under {
  position: absolute;
  inset: 0;
}
.lid {
  position: absolute;
  z-index: 1;
  inset-block: 0;
  background: #c49564 var(--plank) 0 calc(-30 * var(--u)) / calc(170 * var(--u));
  box-shadow:
    inset 0 0 0 0.5px rgb(60 32 10 / 0.7),
    inset calc(0.4 * var(--u)) calc(0.4 * var(--u)) 0 rgb(255 236 205 / 0.3),
    calc(var(--lift) * 3 * var(--u)) calc(var(--lift) * 8 * var(--u))
      calc(var(--lift) * 12 * var(--u)) rgb(0 0 0 / 0.55);
  will-change: transform;
}
.chair {
  position: absolute;
  width: calc(46 * var(--u));
  height: calc(46 * var(--u));
  margin: calc(-23 * var(--u));
  border-radius: 46% 46% 34% 34%;
  background:
    radial-gradient(
      circle at 50% 78%,
      transparent 52%,
      rgb(90 68 48 / 0.55) 53%,
      transparent 60%
    ),
    radial-gradient(circle at 50% 40%, #d9cbb6, #b9a78e);
  box-shadow: calc(1 * var(--u)) calc(3 * var(--u)) calc(7 * var(--u))
    rgb(0 0 0 / 0.42);
}
</style>
