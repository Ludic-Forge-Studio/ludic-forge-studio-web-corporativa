<script setup lang="ts">
import { computed } from "vue";
import { findTable } from "../data/catalog";
import { partners, reviews } from "../data/social-proof";
import Btn from "./LidButton.vue";
import PhotoSlot from "./PhotoSlot.vue";
// Reseñas y sitios donde ver la mesa. Sin datos reales, busca a los primeros.
const props = defineProps<{ product?: string }>();
const list = computed(() =>
  props.product
    ? reviews.filter((review) => review.product === props.product)
    : reviews.slice(0, 6),
);
const demos = partners.filter((partner) => partner.demo);
const month = (date: string) =>
  new Date(date + "-01").toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  });
</script>

<template>
  <div class="proof">
    <div v-if="list.length">
      <h2>Lo que dicen en su casa</h2>
      <ul class="reviews">
        <li v-for="review in list" :key="review.name + review.date">
          <p class="stars">
            {{ "★".repeat(review.stars)
            }}<span class="sr">{{ review.stars }} de 5</span>
          </p>
          <blockquote>{{ review.text }}</blockquote>
          <p class="small">
            {{ review.name }}, {{ review.city }}.
            {{ findTable(review.product)?.name }}, {{ month(review.date) }}
          </p>
        </li>
      </ul>
    </div>
    <div v-if="demos.length">
      <h2>Dónde probarla</h2>
      <ul>
        <li v-for="partner in demos" :key="partner.name">
          <a class="link" :href="partner.url" target="_blank" rel="noopener">{{
            partner.name
          }}</a>
          {{ partner.city }}
        </li>
      </ul>
    </div>
    <div v-else class="club">
      <PhotoSlot id="local-con-mesa" ratio="16 / 9" />
      <div class="stack">
        <h2>¿Tienes un club o una tienda?</h2>
        <p>
          Buscamos el primer sitio donde dejar una mesa montada para que la
          gente la toque.
        </p>
        <Btn to="/clubes-y-tiendas" variant="quiet">Hablemos</Btn>
      </div>
    </div>
  </div>
</template>

<style scoped>
.proof {
  display: grid;
  gap: clamp(3rem, 7vw, 6rem);
}
.reviews {
  display: grid;
  gap: 2rem;
  margin-top: 2rem;
}
blockquote {
  font-size: 1.2rem;
  line-height: 1.45;
}
.stars {
  color: var(--amber-hi);
}
.club {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}
@media (width <= 900px) {
  .club {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
