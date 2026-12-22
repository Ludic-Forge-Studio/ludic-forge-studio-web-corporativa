<script setup lang="ts">
import { storeOpen } from "../data/site";
// Imagen de producto. Mientras no haya fotos reales, avisa de que es un diseño.
withDefaults(
  defineProps<{
    src: string;
    alt: string;
    width?: number;
    height?: number;
    eager?: boolean;
    tag?: boolean;
    /** Qué producto se ve, si no es el de la página. */
    shows?: string;
  }>(),
  { width: 960, height: 960, tag: true, shows: undefined },
);
</script>

<template>
  <figure class="shot">
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
    />
    <span v-if="tag && !storeOpen" class="design-tag">{{
      shows ? `${shows}, imagen de diseño` : "Imagen de diseño"
    }}</span>
  </figure>
</template>
