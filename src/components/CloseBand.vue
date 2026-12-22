<script setup lang="ts">
import { storeOpen } from "../data/site";
import JointEdge from "./JointEdge.vue";
import Btn from "./LidButton.vue";
import NotifyForm from "./NotifyForm.vue";
// Final de página: antes de abrir, el aviso; con la tienda abierta, a montarla.
withDefaults(
  defineProps<{
    title: string;
    text: string;
    /** Color de la superficie de arriba. */
    from: string;
    felt?: string;
    preset?: string[];
  }>(),
  { felt: "var(--clay)", preset: undefined },
);
</script>

<template>
  <section class="section on-felt closing" :style="{ '--felt': felt }">
    <JointEdge :from="from" />
    <div v-if="storeOpen" class="wrap stack">
      <h2>Monta la tuya</h2>
      <p class="lead">
        Elige mesa, tapete y piezas, y mira cómo queda en 3D con el precio a la
        vista.
      </p>
      <Btn to="/monta-tu-mesa">Empezar</Btn>
    </div>
    <div v-else class="wrap duo even">
      <div class="stack">
        <h2>{{ title }}</h2>
        <p class="lead">{{ text }}</p>
      </div>
      <NotifyForm :preset="preset" />
    </div>
  </section>
</template>

<style scoped>
.closing {
  padding-bottom: calc(var(--section) * 1.1);
}
</style>
