<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import CloseBand from "../components/CloseBand.vue";
import FaqList from "../components/FaqList.vue";
import FitPlanner from "../components/FitPlanner.vue";
import TapeMeasure from "../components/TapeMeasure.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { tables } from "../data/catalog";
import type { Faq } from "../data/faqs";

const route = useRoute();
const start = computed(() =>
  tables.some((t) => t.outer && t.slug === route.query.mesa)
    ? String(route.query.mesa)
    : undefined,
);
const faqs: Faq[] = [
  {
    q: "¿Cuánto sitio hay que dejar alrededor de una mesa?",
    a: "Unos 75 cm para sacar la silla y sentarte. Si además tiene que pasar gente por detrás, 90 cm.",
  },
  {
    q: "¿Puedo ponerla contra la pared?",
    a: "Sí. Pierdes los sitios de ese lado y, para jugar, la separas un poco. Muévela entre dos, que pesa.",
  },
  {
    q: "Mi comedor es de 3 × 3 metros. ¿Cuál cabe?",
    a: "Compact cabe de sobra, con 1 metro libre por cada lado. Classic entra con 70 cm por los lados cortos, así que ahí no se saca bien la silla.",
  },
  {
    q: "¿Y si mi habitación no es rectangular?",
    a: "Mide el rectángulo más grande que quepa sin columnas ni muebles y usa ese.",
  },
];
useJsonLd(() => faqLd(faqs));
</script>

<template>
  <section class="intro on-carbon">
    <div class="wrap split">
      <h1>¿Cabe en casa? Lo miramos</h1>
      <p class="lead">
        Es lo primero que hay que saber y casi nadie te lo dice. Pon tus
        medidas, arrastra la mesa y elige a qué juegas.
      </p>
    </div>
  </section>
  <section class="on-plan plan">
    <div class="wrap">
      <FitPlanner :key="start" :initial="start" />
    </div>
  </section>

  <section class="on-brown rules">
    <div class="wrap"><h2>Las medidas que mandan</h2></div>
    <TapeMeasure
      :marks="[
        { cm: 75, text: 'para sacar la silla', strong: true },
        { cm: 90, text: 'para pasar por detrás' },
        { cm: 160, text: 'Classic, de largo', strong: true },
        { cm: 205, text: 'Grand, de largo' },
      ]"
    />
  </section>

  <section class="section on-wood">
    <div class="wrap duo">
      <h2>Mejor que cualquier plano: cinta de pintor</h2>
      <ol class="how">
        <li>
          <h3>Marca la mesa en el suelo</h3>
          <p>
            Para Classic, un rectángulo de 160 × 100 cm. Pégalo donde la
            pondrías.
          </p>
        </li>
        <li>
          <h3>Saca las sillas de verdad</h3>
          <p>
            Siéntate, levántate y abre los cajones y puertas que haya cerca.
          </p>
        </li>
        <li>
          <h3>Vive un par de días con ella</h3>
          <p>Si nadie la ha pisado maldiciendo, cabe.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section on-carbon">
    <div class="wrap duo">
      <h2 class="sticky">Dudas con el metro en la mano</h2>
      <FaqList :items="faqs" />
    </div>
  </section>

  <CloseBand
    title="¿Te cabe?"
    text="Marca la mesa que has medido. Te escribimos una vez, cuando se pueda comprar."
    from="var(--carbon)"
  />
</template>

<style scoped>
.intro {
  padding: clamp(2rem, 5vw, 4rem) 0;
}
.split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 1rem 3rem;
  align-items: end;
}
.plan {
  padding: clamp(2rem, 5vw, 4.5rem) 0 var(--section);
}
.rules {
  padding-block: var(--section) calc(var(--section) * 0.6);
}
.how {
  counter-reset: paso;
  & li {
    padding: 1.4rem 0;
    border-top: 2px solid var(--line);
  }
  & h3 {
    margin-bottom: 0.35rem;
    font-size: 1.9rem;
  }
}
@media (width <= 900px) {
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
