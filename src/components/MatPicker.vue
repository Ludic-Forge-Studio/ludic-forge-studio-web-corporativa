<script setup lang="ts">
import { mats } from "../data/catalog";
const model = defineModel<string>({ required: true });
</script>

<template>
  <fieldset>
    <legend>Color del tapete</legend>
    <div class="chips">
      <button
        v-for="mat in mats"
        :key="mat.id"
        type="button"
        class="chip"
        :aria-pressed="mat.id === model"
        :style="{ '--felt': mat.color }"
        @click="model = mat.id"
      >
        <i class="swatch" :style="{ '--c': mat.color }"></i>{{ mat.name }}
      </button>
    </div>
  </fieldset>
</template>

<style scoped>
legend {
  margin-bottom: 0.6rem;
  font-weight: 640;
}
</style>
