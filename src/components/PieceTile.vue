<script setup lang="ts">
import { Check, Plus } from "lucide-vue-next";
import { computed } from "vue";
import { priceText, productPath, type PieceProduct } from "../data/catalog";
import { useCart } from "../stores/cart";
// Accesorio que se añade a la lista sin salir de la página.
const props = defineProps<{ piece: PieceProduct }>();
const cart = useCart();
const added = computed(() => cart.has(props.piece.slug));
function toggle() {
  if (!added.value) return cart.add(props.piece);
  for (const line of cart.lines)
    if (line.slug === props.piece.slug) cart.remove(line.id);
}
</script>

<template>
  <article class="tile">
    <RouterLink :to="productPath(piece)">
      <img
        :src="piece.image.src"
        :alt="piece.image.alt"
        width="480"
        height="480"
        loading="lazy"
      />
      <h3>{{ piece.name }}</h3>
    </RouterLink>
    <p>{{ piece.solves }}</p>
    <div class="foot">
      <span class="num">{{ priceText(piece.rangeCents) }}</span>
      <button type="button" class="chip" :aria-pressed="added" @click="toggle">
        <component :is="added ? Check : Plus" :size="17" aria-hidden="true" />
        {{ added ? "En tu lista" : "Añadir"
        }}<span class="sr"> {{ piece.name }}</span>
      </button>
    </div>
  </article>
</template>

<style scoped>
.tile {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 0.35rem;
  & a {
    color: inherit;
    text-decoration: none;
  }
  & img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 6px;
    transition: transform 600ms var(--ease);
  }
  & a:hover img {
    transform: translateY(-6px);
  }
  & h3 {
    margin-top: 0.9rem;
  }
}
.foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  margin-top: 0.5rem;
}
</style>
