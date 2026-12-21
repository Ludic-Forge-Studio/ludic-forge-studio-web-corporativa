<script setup lang="ts">
import { computed } from "vue";
const props = withDefaults(defineProps<{ value: number; size?: number }>(), {
  size: 22,
});
const layout: Record<number, [number, number][]> = {
  1: [[12, 12]],
  2: [
    [7.5, 7.5],
    [16.5, 16.5],
  ],
  3: [
    [7, 7],
    [12, 12],
    [17, 17],
  ],
  4: [
    [7.5, 7.5],
    [16.5, 7.5],
    [7.5, 16.5],
    [16.5, 16.5],
  ],
  5: [
    [7, 7],
    [17, 7],
    [12, 12],
    [7, 17],
    [17, 17],
  ],
  6: [
    [7.5, 6.5],
    [16.5, 6.5],
    [7.5, 12],
    [16.5, 12],
    [7.5, 17.5],
    [16.5, 17.5],
  ],
};
const pips = computed(() => layout[props.value] ?? layout[1]);
</script>

<template>
  <svg
    class="die"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="21"
      height="21"
      rx="4.5"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    />
    <circle
      v-for="([cx, cy], index) in pips"
      :key="index"
      :cx="cx"
      :cy="cy"
      r="1.9"
      fill="currentColor"
    />
  </svg>
</template>

<style scoped>
.die {
  flex: none;
}
</style>
