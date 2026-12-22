<script setup lang="ts">
import { computed, ref } from "vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import LeadForm from "../components/LeadForm.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import TopTable from "../components/TopTable.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { mats } from "../data/catalog";
import { customFaqs } from "../data/faqs";

// Se dibuja la mesa que te imaginas y las medidas van solas al formulario.
const length = ref(180);
const width = ref(110);
const seats = computed(() => {
  const long = Math.max(1, Math.floor(length.value / 62));
  return [long, 1, long, 1] as const;
});
const inner = computed(() => [length.value - 20, width.value - 20] as const);
const mat = ref<string>("azul");
const felt = computed(() => mats.find(({ id }) => id === mat.value)!.color);
const people = computed(() => seats.value.reduce((a, b) => a + b, 0));
const change = [
  "Largo y ancho",
  "Altura",
  "Profundidad del hueco",
  "Número de tapas",
  "Cajones y divisiones",
  "Grabado",
];
const keep = [
  "La madera: abedul natural",
  "El carril, para que entren todas las piezas",
  "Las nueve pruebas",
];
const steps = [
  "Nos cuentas qué necesitas y dónde va.",
  "Te decimos si se puede, el precio y el plazo.",
  "Te mandamos el dibujo con todas las medidas.",
  "Lo apruebas por escrito y empezamos a cortar.",
];
useJsonLd(() => faqLd(customFaqs));
</script>

<template>
  <section class="intro on-plan">
    <div class="wrap grid">
      <div class="stack">
        <h1>Dibuja la tuya</h1>
        <p class="lead">
          Para huecos raros, familias grandes e ideas que no están en el
          catálogo. Mueve las medidas y mándanoslas.
        </p>
        <label class="slider"
          ><span
            >Largo <b class="num">{{ length }} cm</b></span
          ><input
            v-model.number="length"
            type="range"
            min="80"
            max="260"
            step="5"
        /></label>
        <label class="slider"
          ><span
            >Ancho <b class="num">{{ width }} cm</b></span
          ><input
            v-model.number="width"
            type="range"
            min="70"
            max="160"
            step="5"
        /></label>
        <div class="chips" role="group" aria-label="Color del tapete">
          <button
            v-for="item in mats"
            :key="item.id"
            type="button"
            class="chip"
            :style="{ '--felt': item.color }"
            :aria-pressed="item.id === mat"
            @click="mat = item.id"
          >
            <i class="swatch" :style="{ '--c': item.color }"></i>{{ item.name }}
          </button>
        </div>
        <p aria-live="polite">
          Caben unas {{ people }} personas. Hueco aproximado de {{ inner[0] }} ×
          {{ inner[1] }} cm.
        </p>
      </div>
      <div class="sketch">
        <TopTable
          :outer="[length, width]"
          :inner="inner"
          :chairs="seats"
          :felt="felt"
        />
      </div>
    </div>
  </section>

  <section class="section on-wood">
    <JointEdge from="var(--parch)" />
    <div class="wrap can">
      <div>
        <h2>Se puede cambiar</h2>
        <ul>
          <li v-for="item in change" :key="item">{{ item }}</li>
        </ul>
      </div>
      <div>
        <h2>No se toca</h2>
        <ul>
          <li v-for="item in keep" :key="item">{{ item }}</li>
        </ul>
      </div>
      <p class="price">
        <b class="num">690 a 1.750 €</b> según tamaño y horas. Precio cerrado
        antes de cortar.
      </p>
    </div>
  </section>

  <section class="section on-brown">
    <div class="wrap duo even">
      <div class="stack">
        <h2>Cómo va</h2>
        <ol class="steps">
          <li v-for="(step, i) in steps" :key="step">
            <b class="num">{{ i + 1 }}</b>{{ step }}
          </li>
        </ol>
      </div>
      <PhotoSlot id="encargo" ratio="4 / 3" />
    </div>
  </section>

  <section id="pedir" class="section on-carbon">
    <div class="wrap duo even">
      <div>
        <h2>Cuéntanosla</h2>
        <p class="lead sent">
          Van con tu mensaje: {{ length }} × {{ width }} cm y tapete
          {{ mats.find(({ id }) => id === mat)!.name.toLowerCase() }}.
        </p>
        <FaqList :items="customFaqs" />
      </div>
      <LeadForm
        kind="a-medida"
        full
        cta="Pedir precio"
        message-label="¿Qué necesitas?"
        message-hint="A qué jugáis, cuántos sois y dónde va a ir."
        :extra="{ medidas: `${length} × ${width} cm`, tapete: mat }"
      />
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding: clamp(2rem, 5vw, 4rem) 0 clamp(4rem, 8vw, 7rem);
}
.grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.5rem, 5vw, 5rem);
  align-items: center;
  & .stack {
    justify-items: stretch;
    gap: 1.3rem;
  }
}
.slider {
  font-weight: 620;
  & span {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  & b {
    font-size: 1.35rem;
  }
}
.sketch {
  --u: min(100cqw / 325, 100cqh / 225);
  container-type: size;
  display: grid;
  place-items: center;
  height: clamp(320px, 44vw, 600px);
}
.can {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem clamp(2rem, 6vw, 6rem);
  & ul {
    margin-top: 1.25rem;
  }
  & li {
    padding: 0.75rem 0;
    border-top: 2px solid var(--line);
    font-size: 1.2rem;
    font-weight: 560;
    color: var(--ink);
  }
}
.price {
  grid-column: 1/-1;
  max-width: none;
  font-size: 1.2rem;
  & b {
    margin-right: 0.6rem;
    font-size: clamp(2rem, 4.5vw, 3.4rem);
    color: var(--ink);
  }
}
.steps li {
  display: flex;
  gap: 1.1rem;
  align-items: baseline;
  padding: 0.9rem 0;
  font-size: 1.2rem;
  line-height: 1.4;
  & b {
    font-size: 1.6rem;
    color: var(--wood);
  }
}
.sent {
  margin: 1rem 0 2rem;
}
@media (width <= 900px) {
  .grid,
  .can {
    grid-template-columns: minmax(0, 1fr);
  }
  .sketch {
    height: 62vw;
  }
}
</style>
