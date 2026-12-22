<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import Btn from "../components/LidButton.vue";
import D20 from "../components/DieTwenty.vue";
import FaqList from "../components/FaqList.vue";
import GameFit from "../components/GameFit.vue";
import JointEdge from "../components/JointEdge.vue";
import NotifyForm from "../components/NotifyForm.vue";
import PieceTile from "../components/PieceTile.vue";
import ShotImg from "../components/ShotImg.vue";
import TapeMeasure from "../components/TapeMeasure.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { findPiece, findTable, priceText, productPath } from "../data/catalog";
import { playerFaqs } from "../data/faqs";
import type { Player } from "../data/games";
import { playerPages } from "../data/players";
import { storeOpen } from "../data/site";

const route = useRoute();
const player = computed(() => route.meta.player as Player);
const page = computed(() => playerPages[player.value]);
const table = computed(() => findTable(page.value.table)!);
const rolled = ref(0);
const fate = computed(() => {
  if (!rolled.value) return "Tira a ver cómo va la próxima sesión.";
  if (rolled.value === 1) return "Pifia. El dado, debajo del sofá.";
  if (rolled.value === 20) return "Crítico. No falla nadie y hay pizza.";
  return rolled.value < 11
    ? "Falta uno del grupo. La partida espera debajo de las tapas."
    : "Sesión completa. Y la semana que viene, seguís desde aquí.";
});
useJsonLd(() => faqLd(playerFaqs[player.value]));
</script>

<template>
  <div :key="player" :style="{ '--felt': page.felt }">
    <section class="intro on-felt">
      <div class="wrap grid">
        <div class="stack">
          <h1>{{ page.title }}</h1>
          <p class="lead">{{ page.lead }}</p>
          <div class="row">
            <Btn :to="productPath(table)">Ver {{ table.name }}</Btn>
            <Btn to="#medidas" variant="quiet">¿Cabe lo mío?</Btn>
          </div>
        </div>
      </div>
      <ShotImg class="hero-shot" v-bind="page.image" eager />
    </section>

    <section class="section on-carbon">
      <JointEdge :from="page.felt" />
      <div class="wrap duo">
        <div class="stack sticky">
          <h2>{{ page.problemsTitle }}</h2>
          <template v-if="player === 'rol'">
            <D20 label="Tirar el dado de veinte" @roll="rolled = $event" />
            <p aria-live="polite">{{ fate }}</p>
          </template>
        </div>
        <ol class="problems">
          <li v-for="item in page.problems" :key="item.before">
            <p class="before">{{ item.before }}</p>
            <p>{{ item.after }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="player === 'wargames'" class="on-carbon">
      <TapeMeasure
        :marks="[
          { cm: 56, text: 'Kill Team, de ancho' },
          { cm: 112, text: 'Combat Patrol, de largo' },
          { cm: 152, text: '2.000 puntos' },
          { cm: 185, text: 'el hueco de Grand, para 6 pies', strong: true },
        ]"
      />
    </section>

    <section id="medidas" class="section on-plan">
      <div class="wrap">
        <div class="head split">
          <h2>{{ page.fitTitle }}</h2>
          <p class="lead">
            Las mesas y los juegos están a la misma escala. Elige uno y mira
            dónde entra.
          </p>
        </div>
        <GameFit :player="player" :felt="page.felt" />
      </div>
    </section>

    <section class="section on-brown">
      <div class="wrap pick">
        <ShotImg v-bind="table.image" />
        <div class="stack">
          <h2>La tuya es {{ table.name }}</h2>
          <p class="lead">{{ page.why }}</p>
          <p class="num price">{{ priceText(table.rangeCents) }}</p>
          <div class="row">
            <Btn :to="productPath(table)">Ver {{ table.name }}</Btn>
            <RouterLink
              class="link"
              :to="productPath(findTable(page.other)!)"
              >{{ page.otherText }}</RouterLink
            >
          </div>
        </div>
      </div>
    </section>

    <section class="section on-wood">
      <JointEdge from="var(--brown)" />
      <div class="wrap">
        <div class="head"><h2>Lo que más vas a usar</h2></div>
        <div class="tiles">
          <PieceTile
            v-for="slug in page.pieces"
            :key="slug"
            :piece="findPiece(slug)!"
          />
        </div>
      </div>
    </section>

    <section class="section on-carbon">
      <div class="wrap duo">
        <h2 class="sticky">Preguntas de la casa</h2>
        <FaqList :items="playerFaqs[player]" />
      </div>
    </section>

    <section class="section on-felt">
      <div class="wrap duo even">
        <div class="stack">
          <h2>{{ page.close }}</h2>
          <p class="lead">
            {{
              storeOpen
                ? "Monta la tuya en 3D y mira el precio."
                : "Aún no se vende. Te escribimos una vez, el día que se pueda."
            }}
          </p>
          <RouterLink class="link" to="/monta-tu-mesa">Verla en 3D</RouterLink>
        </div>
        <NotifyForm v-if="!storeOpen" :product="table.name" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  position: relative;
  display: grid;
  align-items: center;
  min-height: calc(92svh - var(--header));
  padding-block: 3rem;
  overflow: hidden;
  box-shadow: inset 0 14px 30px rgb(0 0 0 / 0.45);
}
.grid {
  position: relative;
  z-index: 1;
  & .stack {
    width: min(54%, 640px);
    gap: 1.5rem;
  }
}
.hero-shot {
  position: absolute;
  inset: 0 0 0 auto;
  width: 50%;
  border-radius: 0;
  clip-path: polygon(14% 0, 100% 0, 100% 100%, 0 100%);
  & :deep(.design-tag) {
    left: auto;
    right: 1rem;
    bottom: 2.6rem;
  }
}
h1 {
  font-size: clamp(3rem, 7vw, 5.6rem);
}
.problems li {
  padding: 1.6rem 0;
  border-top: 1px solid var(--line);
}
.before {
  margin-bottom: 0.4rem;
  font-family: var(--display);
  font-size: clamp(1.7rem, 2.8vw, 2.4rem);
  font-weight: 700;
  line-height: 1.05;
  color: var(--ink);
}
.split {
  grid-template-columns: 7fr 5fr;
  align-items: end;
  gap: 1rem 3rem;
}
.pick {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1.5rem, 6vw, 6rem);
  align-items: center;
}
.price {
  font-size: 1.8rem;
  color: var(--ink);
}
.tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
@media (width <= 900px) {
  .intro {
    min-height: 0;
    padding-block: 2.5rem 0;
  }
  .grid .stack {
    width: 100%;
  }
  .hero-shot {
    position: static;
    width: 100%;
    margin-top: 2.5rem;
    aspect-ratio: 5/4;
    clip-path: polygon(0 9%, 100% 0, 100% 100%, 0 100%);
  }
  .split,
  .pick {
    grid-template-columns: minmax(0, 1fr);
  }
  .tiles {
    grid-template-columns: 1fr 1fr;
    gap: 2rem 1rem;
  }
}
</style>
