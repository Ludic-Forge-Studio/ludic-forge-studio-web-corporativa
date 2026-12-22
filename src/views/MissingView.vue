<script setup lang="ts">
import { ref } from "vue";
import Btn from "../components/LidButton.vue";
import D20 from "../components/DieTwenty.vue";
const text = ref("Has sacado un 1 buscando esta página.");
function roll(value: number) {
  text.value =
    value === 20
      ? "Un 20. Pero la página sigue sin existir."
      : value === 1
        ? "Otro 1. Mejor no tires más."
        : `Un ${value}. No llega para encontrarla.`;
}
</script>

<template>
  <section class="missing on-felt" style="--felt: var(--forest-deep)">
    <div class="wrap">
      <D20 label="Volver a tirar" :first="1" @roll="roll" />
      <h1>Pifia</h1>
      <p class="lead" aria-live="polite">{{ text }}</p>
      <div class="row">
        <Btn to="/mesas">Ver las mesas</Btn>
        <Btn to="/" variant="quiet">Ir al inicio</Btn>
      </div>
    </div>
  </section>
</template>

<style scoped>
.missing {
  display: grid;
  place-items: center;
  min-height: calc(92svh - var(--header));
  padding-block: 4rem;
  box-shadow: inset 0 18px 40px rgb(0 0 0 / 0.5);
  & .wrap {
    display: grid;
    gap: 1.4rem;
    justify-items: center;
    text-align: center;
  }
  & h1 {
    font-size: clamp(5rem, 16vw, 6rem);
  }
}
</style>
