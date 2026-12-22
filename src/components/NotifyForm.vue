<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { tables } from "../data/catalog";
import LeadForm from "./LeadForm.vue";
// «Avísame cuando salga». En una ficha la mesa ya viene elegida.
const props = defineProps<{
  product?: string;
  detail?: string;
  /** Mesas marcadas de entrada. */
  preset?: string[];
}>();
const chosen = ref<string[]>([]);
watch(
  () => props.preset,
  (names) => names && (chosen.value = [...names]),
  { immediate: true },
);
function toggle(name: string) {
  chosen.value = chosen.value.includes(name)
    ? chosen.value.filter((item) => item !== name)
    : [...chosen.value, name];
}
const extra = computed(() => ({
  producto: props.product ?? chosen.value.join(", "),
  ...(props.detail ? { detalle: props.detail } : {}),
}));
</script>

<template>
  <LeadForm
    kind="aviso"
    cta="Avísame cuando salga"
    :extra="extra"
    done="Te escribiremos una vez, cuando se pueda comprar. Nada de correos cada semana."
  >
    <fieldset v-if="!product" class="field">
      <legend>¿Cuál te interesa?</legend>
      <div class="chips">
        <button
          v-for="table in tables"
          :key="table.slug"
          type="button"
          class="chip"
          :aria-pressed="chosen.includes(table.name)"
          @click="toggle(table.name)"
        >
          {{ table.name }}
        </button>
      </div>
    </fieldset>
  </LeadForm>
</template>

<style scoped>
legend {
  margin-bottom: 0.6rem;
}
</style>
