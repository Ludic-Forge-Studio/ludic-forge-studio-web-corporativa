<script setup lang="ts">
import { Check } from "lucide-vue-next";
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import Btn from "../components/LidButton.vue";
import BuyFacts from "../components/BuyFacts.vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import MatPicker from "../components/MatPicker.vue";
import NotifyForm from "../components/NotifyForm.vue";
import PieceTile from "../components/PieceTile.vue";
import ProofBlock from "../components/ProofBlock.vue";
import ShotImg from "../components/ShotImg.vue";
import Table3D from "../components/Table3DAsync";
import VideoSlot from "../components/VideoSlot.vue";
import { breadcrumbLd, faqLd, productLd, useJsonLd } from "../composables/seo";
import {
  findPiece,
  isFixedPrice,
  mats,
  priceText,
  productPath,
} from "../data/catalog";
import { hasReviews } from "../data/social-proof";
import { pieceFaqs } from "../data/faqs";
import { storeOpen } from "../data/site";
import { videosFor } from "../data/videos";
import { useCart } from "../stores/cart";

const route = useRoute();
const cart = useCart();
const piece = computed(() => findPiece(String(route.params.slug))!);
const quantity = ref(1);
const mat = ref<string>("arcilla");
const added = ref(false);
watch(piece, () => {
  quantity.value = 1;
  added.value = false;
});
const hasMat = computed(() => piece.value.slug === "bandeja-de-dados");
const inScene = computed(() => piece.value.category === "accesorios");
const clips = computed(() => videosFor(piece.value.slug));
const canBuy = computed(
  () => storeOpen && isFixedPrice(piece.value.rangeCents),
);
function add() {
  cart.add(
    piece.value,
    hasMat.value
      ? [`Tapete ${mats.find((m) => m.id === mat.value)!.name.toLowerCase()}`]
      : [],
    quantity.value,
  );
  added.value = true;
}
useJsonLd(() => [
  productLd(piece.value),
  faqLd(pieceFaqs[piece.value.slug]),
  breadcrumbLd([
    ["Accesorios", "/accesorios"],
    [piece.value.name, productPath(piece.value)],
  ]),
]);
</script>

<template>
  <div :key="piece.slug">
    <section class="buy on-carbon">
      <div class="wrap grid">
        <ShotImg v-bind="piece.image" eager class="main" />
        <div class="panel">
          <nav aria-label="Estás en">
            <RouterLink to="/accesorios">Accesorios</RouterLink>
          </nav>
          <h1>{{ piece.name }}</h1>
          <p class="lead">{{ piece.promise }}</p>
          <p class="price">
            <b class="num">{{ priceText(piece.rangeCents) }}</b>
            <span>{{
              isFixedPrice(piece.rangeCents)
                ? "IVA incluido"
                : "Precio previsto, con IVA"
            }}</span>
          </p>
          <MatPicker v-if="hasMat" v-model="mat" />
          <div class="actions">
            <label class="qty">
              <span class="sr">Unidades</span>
              <select v-model.number="quantity" class="input">
                <option v-for="n in 8" :key="n" :value="n">{{ n }}</option>
              </select>
            </label>
            <Btn @click="add">{{
              canBuy ? "Añadir al carrito" : "Guardar en mi lista"
            }}</Btn>
          </div>
          <p v-if="added" class="added" role="status">
            <Check :size="20" aria-hidden="true" /> Guardado.
            <RouterLink class="link" to="/carrito">Ver mi lista</RouterLink>
          </p>
          <BuyFacts
            :name="piece.name"
            stage="En prototipo. Todavía no se vende."
          />
        </div>
      </div>
    </section>

    <section class="section on-wood">
      <JointEdge from="var(--carbon)" />
      <div class="wrap duo">
        <h2>{{ piece.solves }}</h2>
        <ul class="uses">
          <li v-for="use in piece.uses" :key="use">{{ use }}</li>
        </ul>
      </div>
    </section>

    <section class="place on-brown">
      <div class="wrap duo" :class="{ solo: !inScene }">
        <div class="stack">
          <h2>Dónde va</h2>
          <p class="lead">{{ piece.where }}</p>
          <p>
            {{ piece.size }}. Las medidas exactas saldrán del prototipo y las
            verás aquí.
          </p>
          <RouterLink
            v-if="inScene"
            class="link"
            :to="{ path: '/monta-tu-mesa', query: { piezas: piece.slug } }"
            >Ponerla en mi mesa</RouterLink
          >
        </div>
        <Table3D
          v-if="inScene"
          class="scene"
          :outer="[160, 100]"
          felt="#42664d"
          open
          orbit
          :pieces="[piece.slug]"
          :label="`Classic en 3D con ${piece.name.toLowerCase()}`"
        >
          <template #fallback><ShotImg v-bind="piece.image" /></template>
        </Table3D>
        <ShotImg v-else v-bind="piece.image" />
      </div>
    </section>

    <section v-if="clips.length" class="section on-carbon">
      <div class="wrap duo">
        <div class="stack">
          <h2>Se ve mejor que se cuenta</h2>
          <p class="lead">
            El vídeo es la misma guía que va en la caja, pero en movimiento.
          </p>
        </div>
        <VideoSlot v-for="id in clips" :id="id" :key="id" />
      </div>
    </section>

    <section class="section on-felt" style="--felt: var(--forest-deep)">
      <div class="wrap pair">
        <div class="stack">
          <h2>Se lleva bien con</h2>
          <RouterLink class="link" to="/accesorios"
            >Todos los accesorios</RouterLink
          >
        </div>
        <PieceTile
          v-for="slug in piece.pairs"
          :key="slug"
          :piece="findPiece(slug)!"
          style="--felt: var(--clay)"
        />
      </div>
    </section>

    <section class="section on-brown">
      <div class="wrap duo">
        <div class="stack sticky">
          <h2>Dudas</h2>
          <p v-if="!hasReviews(piece.slug)">
            Aún no hay opiniones. Solo podrá opinar quien la compre.
          </p>
        </div>
        <FaqList :items="pieceFaqs[piece.slug]" />
      </div>
    </section>

    <section v-if="!canBuy" class="section on-carbon">
      <div class="wrap duo even">
        <div class="stack">
          <h2>Te avisamos cuando salga</h2>
          <p class="lead">Un correo, el día que se pueda pedir.</p>
        </div>
        <NotifyForm :product="piece.name" />
      </div>
    </section>
    <section v-if="hasReviews(piece.slug)" class="section on-carbon">
      <div class="wrap"><ProofBlock :product="piece.slug" /></div>
    </section>
  </div>
</template>

<style scoped>
.buy {
  padding: clamp(1.25rem, 3vw, 2.5rem) 0 var(--section);
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}
.panel {
  display: grid;
  gap: 1.35rem;
  & nav a {
    color: var(--ink-2);
  }
  & h1 {
    font-size: clamp(2.9rem, 5.6vw, 4.6rem);
  }
}
.price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.3rem 0.9rem;
  & b {
    font-size: 2.3rem;
    line-height: 1.1;
    color: var(--ink);
  }
}
.actions {
  display: flex;
  gap: 0.9rem;
  & .btn {
    flex: 1;
  }
}
.qty {
  width: 92px;
  & select {
    height: 100%;
  }
}
.added {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--ink);
}
.uses li {
  padding: 1.1rem 0;
  border-top: 2px solid var(--line);
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  font-weight: 560;
  line-height: 1.3;
  color: var(--ink);
}
.place {
  padding-block: clamp(3rem, 6vw, 5rem);
  & .duo {
    align-items: center;
  }
}
.scene {
  height: clamp(340px, 46vw, 600px);
}
.pair {
  display: grid;
  grid-template-columns: 5fr 4fr 4fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
}
@media (width <= 900px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .pair {
    grid-template-columns: 1fr 1fr;
    & .stack {
      grid-column: 1/-1;
    }
  }
}
</style>
