<script setup lang="ts">
import { computed } from "vue";
import CloseBand from "../components/CloseBand.vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import PieceTile from "../components/PieceTile.vue";
import RailPlay from "../components/RailPlay.vue";
import ShotImg from "../components/ShotImg.vue";
import VideoSlot from "../components/VideoSlot.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { findPiece, pieces, priceText, tables } from "../data/catalog";
import { piecesFaqs } from "../data/faqs";
import { useCart } from "../stores/cart";

const cart = useCart();
const onRail = pieces.filter((piece) => piece.onRail);
const loose = ["bandeja-de-dados", "guardatapas-vertical"].map((slug) =>
  findPiece(slug)!,
);
const shelf = findPiece("estanterias")!;
const withRail = computed(() =>
  tables.filter((table) => table.rail).map((table) => table.name),
);
useJsonLd(() => faqLd(piecesFaqs));
</script>

<template>
  <section class="intro on-carbon">
    <div class="wrap split">
      <h1>Saca trastos del tapete</h1>
      <p class="lead">
        Cartas, cerveza, fichas y hojas de personaje, colgadas del canto. La
        mesa lleva una ranura y cada pieza se mueve por ella. Pruébalo.
      </p>
    </div>
    <RailPlay />
  </section>

  <section class="section on-wood">
    <JointEdge from="var(--carbon)" />
    <div class="wrap">
      <div class="head split">
        <h2>Las que van en el carril</h2>
        <p class="lead">
          Sirven en {{ withRail.join(", ").replace(/, ([^,]*)$/, " y $1") }}. Se
          ponen y se quitan sin herramientas.
        </p>
      </div>
      <div class="tiles">
        <PieceTile v-for="piece in onRail" :key="piece.slug" :piece="piece" />
      </div>
    </div>
  </section>

  <section class="section on-felt" style="--felt: var(--clay)">
    <div class="wrap pair">
      <div class="stack">
        <h2>Las que van por libre</h2>
        <p class="lead">
          No necesitan carril. La bandeja de dados sirve en cualquier mesa,
          también en la que ya tienes.
        </p>
        <p v-if="cart.count">
          <RouterLink class="link" to="/carrito"
            >Ver mi lista ({{ cart.count }})</RouterLink
          >
        </p>
      </div>
      <PieceTile
        v-for="piece in loose"
        :key="piece.slug"
        :piece="piece"
        style="--felt: var(--carbon)"
      />
    </div>
  </section>

  <section class="section on-brown">
    <div class="wrap shelf">
      <ShotImg
        src="/images/interior.jpg"
        alt="Mueble y estante con juegos junto a la mesa"
      />
      <div class="stack">
        <h2>{{ shelf.promise }}</h2>
        <p class="lead">{{ shelf.description }}</p>
        <p class="num">{{ priceText(shelf.rangeCents) }}, previsto</p>
        <RouterLink class="link" to="/mobiliario/estanterias"
          >Ver la estantería</RouterLink
        >
      </div>
    </div>
  </section>

  <section class="section on-carbon">
    <div class="wrap duo">
      <div class="stack">
        <h2>Antes de pedir piezas</h2>
        <VideoSlot id="carril" class="clip" />
      </div>
      <FaqList :items="piecesFaqs" />
    </div>
  </section>

  <CloseBand
    title="Las piezas salen con las mesas"
    text="Dinos con qué mesa las usarías y te escribimos cuando se puedan pedir."
    from="var(--carbon)"
  />
</template>

<style scoped>
.intro {
  padding: clamp(2.5rem, 6vw, 5rem) 0 var(--section);
  & .split {
    margin-bottom: clamp(2rem, 4vw, 3.5rem);
  }
}
.split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 1rem 3rem;
  align-items: end;
}
.tiles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2.5rem 1.5rem;
}
.pair {
  display: grid;
  grid-template-columns: 5fr 4fr 4fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
}
.shelf {
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1.5rem, 6vw, 6rem);
  align-items: center;
  & .shot {
    aspect-ratio: 5/4;
  }
  & .num {
    font-size: 1.4rem;
    color: var(--ink);
  }
}
.clip {
  width: 100%;
  margin-top: 1rem;
}
@media (width <= 900px) {
  .split,
  .shelf {
    grid-template-columns: minmax(0, 1fr);
  }
  .tiles {
    grid-template-columns: 1fr 1fr;
    gap: 2rem 1rem;
  }
  .pair {
    grid-template-columns: 1fr 1fr;
    & .stack {
      grid-column: 1/-1;
    }
  }
}
</style>
