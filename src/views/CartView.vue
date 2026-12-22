<script setup lang="ts">
import { Trash2 } from "lucide-vue-next";
import { computed } from "vue";
import Btn from "../components/LidButton.vue";
import LeadForm from "../components/LeadForm.vue";
import PieceTile from "../components/PieceTile.vue";
import TopTable from "../components/TopTable.vue";
import { pieces, priceText, productPath } from "../data/catalog";
import { storeOpen } from "../data/site";
import { maxUnits, useCart } from "../stores/cart";

const cart = useCart();
const hasTable = computed(() =>
  cart.lines.some(
    ({ product }) => product.category === "mesas" && product.slug !== "topper",
  ),
);
const engraved = computed(() =>
  cart.lines.some(({ options }) =>
    options.some((option) => option.startsWith("Grabado")),
  ),
);
// Lo que falta para jugar cómodo con lo que ya hay en la lista.
const missing = computed(() =>
  (hasTable.value
    ? ["guardatapas-vertical", "posavasos", "bandejas", "portacartas"]
    : ["bandeja-de-dados", "posavasos", "portacartas"]
  )
    .filter((slug) => !cart.has(slug))
    .slice(0, 3)
    .map((slug) => pieces.find((piece) => piece.slug === slug)!),
);
const lineTotal = ([low, high]: readonly [number, number], quantity: number) =>
  priceText([low * quantity, high * quantity]);
</script>

<template>
  <section class="cart on-carbon">
    <div class="wrap">
      <h1>{{ storeOpen ? "Tu carrito" : "Tu lista" }}</h1>
      <div v-if="!cart.lines.length" class="empty">
        <div class="stack">
          <p class="lead">Aún no hay nada. La mesa está recogida.</p>
          <div class="row">
            <Btn to="/mesas">Ver las mesas</Btn>
            <Btn to="/accesorios" variant="quiet">Ver accesorios</Btn>
          </div>
        </div>
        <TopTable
          aria-hidden="true"
          :outer="[160, 100]"
          :inner="[140, 80]"
          :lids="[0, 0, 0]"
          :chairs="[3, 0, 3, 0]"
        />
      </div>
      <div v-else class="grid">
        <ul class="lines">
          <li v-for="line in cart.lines" :key="line.id">
            <img
              :src="line.product.image.src"
              alt=""
              width="130"
              height="130"
            />
            <div>
              <h2>
                <RouterLink :to="productPath(line.product)">{{
                  line.product.name
                }}</RouterLink>
              </h2>
              <p v-for="option in line.options" :key="option">{{ option }}</p>
              <div class="tools">
                <label
                  ><span class="sr">Unidades de {{ line.product.name }}</span>
                  <select
                    class="input"
                    :value="line.quantity"
                    @change="
                      cart.setQuantity(
                        line.id,
                        Number(($event.target as HTMLSelectElement).value),
                      )
                    "
                  >
                    <option v-for="n in maxUnits" :key="n" :value="n">
                      {{ n }}
                    </option>
                  </select></label
                >
                <button
                  type="button"
                  class="link"
                  @click="cart.remove(line.id)"
                >
                  <Trash2 :size="17" aria-hidden="true" /> Quitar<span
                    class="sr"
                  >
                    {{ line.product.name }}</span
                  >
                </button>
              </div>
            </div>
            <b class="num">{{
              lineTotal(line.product.rangeCents, line.quantity)
            }}</b>
          </li>
        </ul>
        <aside class="summary">
          <dl>
            <div>
              <dt>Total</dt>
              <dd class="num big">{{ priceText(cart.total) }}</dd>
            </div>
            <div>
              <dt>IVA</dt>
              <dd>Incluido</dd>
            </div>
            <div>
              <dt>Envío</dt>
              <dd>Según tu código postal, antes de pagar</dd>
            </div>
            <div v-if="engraved">
              <dt>Grabado</dt>
              <dd>Precio por confirmar. No se puede devolver</dd>
            </div>
          </dl>
          <template v-if="storeOpen">
            <Btn to="/pago">Ir a pagar</Btn>
            <p class="small">
              Sin crear cuenta. 14 días para devolver, 3 años de garantía.
            </p>
          </template>
          <template v-else>
            <p>
              Todavía no se puede comprar. Mándanos la lista y te escribimos
              cuando salga, o antes si tienes dudas.
            </p>
            <LeadForm
              kind="lista"
              cta="Mandar mi lista"
              :extra="{ lista: cart.asText }"
              done="Tenemos tu lista. Te escribiremos cuando se pueda comprar."
            />
          </template>
        </aside>
      </div>
    </div>
  </section>
  <section v-if="cart.lines.length && missing.length" class="section on-felt">
    <div class="wrap">
      <div class="head">
        <h2>
          {{
            hasTable && !cart.has("guardatapas-vertical")
              ? "¿Dónde vas a dejar las tapas?"
              : "Le va bien"
          }}
        </h2>
      </div>
      <div class="tiles">
        <PieceTile
          v-for="piece in missing"
          :key="piece.slug"
          :piece="piece"
          style="--felt: var(--clay)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cart {
  min-height: 60svh;
  padding: clamp(2rem, 5vw, 4rem) 0 var(--section);
  & h1 {
    margin-bottom: 2rem;
    font-size: clamp(2.8rem, 6vw, 4.8rem);
  }
}
.empty {
  --u: clamp(1.4px, 0.22vw, 3.2px);
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 5rem 3rem;
  align-items: start;
  padding: 1rem 0 calc(34 * var(--u));
  @media (width <= 800px) {
    grid-template-columns: 1fr;
  }
}
.grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}
.lines li {
  display: grid;
  grid-template-columns: 130px 1fr auto;
  gap: 1.25rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--line);
  & img {
    width: 130px;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 6px;
  }
  & h2 {
    font-size: 1.8rem;
    & a {
      text-decoration: none;
    }
  }
  & p {
    line-height: 1.45;
  }
  & > b {
    font-size: 1.15rem;
  }
}
.tools {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  margin-top: 0.7rem;
  & select {
    width: 78px;
    min-height: 44px;
    padding-block: 0.4rem;
  }
}
.summary {
  position: sticky;
  top: calc(var(--header) + 1.5rem);
  display: grid;
  gap: 1.25rem;
  padding: clamp(1.25rem, 2.5vw, 2rem);
  border-radius: 8px;
  background: var(--brown) var(--grain);
  & dl > div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    padding: 0.55rem 0;
    border-bottom: 1px solid var(--line);
  }
  & dt {
    font-weight: 640;
  }
  & dd {
    color: var(--ink-2);
    text-align: right;
  }
  & .big {
    font-size: 1.9rem;
    color: var(--ink);
  }
}
.tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
@media (width <= 900px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .summary {
    position: static;
  }
  .tiles {
    grid-template-columns: 1fr 1fr;
    gap: 2rem 1rem;
  }
}
@media (width <= 520px) {
  .lines li {
    grid-template-columns: 84px 1fr;
    & img {
      width: 84px;
    }
    & > b {
      grid-column: 2;
    }
  }
}
</style>
