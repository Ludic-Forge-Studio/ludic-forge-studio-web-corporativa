<script setup lang="ts">
// Unión de cola de milano con la superficie de arriba. `from` es su color.
defineProps<{ from: string }>();
</script>

<template>
  <i class="joint" :style="{ '--from': from }" aria-hidden="true"></i>
</template>

<style scoped>
.joint {
  position: absolute;
  z-index: 2;
  inset: -1px 0 auto;
  height: 28px;
  background: var(--from);
  mask: var(--dovetail) center top / 72px 28px repeat-x;
  pointer-events: none;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .joint {
      animation: fit linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 34%;
    }
  }
}
@keyframes fit {
  from {
    transform: translateY(-28px);
  }
}
</style>
