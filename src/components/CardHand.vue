<script setup lang="ts">
import { computed, ref } from "vue";
import { priceText, productPath, tables } from "../data/catalog";
import { storeOpen } from "../data/site";
import { easeInOut, span, useScroll } from "../composables/useScroll";

// Las cinco mesas como una mano de cartas que se abre al bajar.
const hand = ref<HTMLElement>();
const progress = useScroll(hand, { mode: "view" });
const opened = computed(() => easeInOut(span(progress.value, 0.25, 0.92)));
const price = (index: number) => {
  const { rangeCents } = tables[index];
  const text = priceText(rangeCents);
  return storeOpen || rangeCents[0] === rangeCents[1]
    ? text
    : `${text}, previsto`;
};
</script>

<template>
  <ul ref="hand" class="hand" :style="{ '--open': opened }">
    <li
      v-for="(table, i) in tables"
      :key="table.slug"
      :style="{ '--i': i - 2, '--abs': Math.abs(i - 2) }"
    >
      <RouterLink :to="productPath(table)" class="card">
        <span class="index num" aria-hidden="true">{{
          table.slug === "topper" ? "+" : table.players
        }}</span>
        <img
          :src="table.image.src"
          :alt="table.image.alt"
          width="480"
          height="480"
          loading="lazy"
        />
        <h3>{{ table.name }}</h3>
        <p>{{ table.promise }}</p>
        <dl>
          <div>
            <dt class="sr">Medida</dt>
            <dd>{{ table.size }}</dd>
          </div>
          <div>
            <dt class="sr">Para</dt>
            <dd>
              {{
                table.slug === "topper"
                  ? "Se pone sobre la tuya"
                  : `${table.players} personas`
              }}
            </dd>
          </div>
          <div class="price">
            <dt class="sr">Precio</dt>
            <dd class="num">{{ price(i) }}</dd>
          </div>
        </dl>
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped>
.hand {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.9rem;
  padding-block: 1.5rem 3rem;
}
li {
  --shut: calc(1 - var(--open));
  transform: translate(
      calc(var(--i) * -76% * var(--shut)),
      calc(var(--abs) * var(--abs) * 14px * var(--shut) + 60px * var(--shut))
    )
    rotate(calc(var(--i) * 8deg * var(--shut) + var(--i) * 0.7deg));
  transform-origin: 50% 120%;
}
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0.6rem 0.6rem 1rem;
  border-radius: 14px;
  background: var(--parch);
  color: #241c15;
  text-decoration: none;
  box-shadow:
    0 0 0 1px rgb(60 38 18 / 0.3),
    0 18px 26px -14px rgb(0 0 0 / 0.75);
  transition:
    transform 460ms var(--ease),
    box-shadow 460ms var(--ease);
  &:hover,
  &:focus-visible {
    transform: translateY(-16px) rotate(-1deg);
    box-shadow:
      0 0 0 1px rgb(60 38 18 / 0.3),
      0 38px 34px -20px rgb(0 0 0 / 0.8);
  }
  & img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 9px;
  }
}
.index {
  position: absolute;
  top: 1.05rem;
  left: 1.05rem;
  min-width: 2.6rem;
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
  background: var(--parch);
  font-size: 1.2rem;
  text-align: center;
}
h3 {
  margin: 0.9rem 0.4rem 0.3rem;
  font-size: clamp(1.7rem, 2.4vw, 2.2rem);
  color: inherit;
}
.card p {
  margin: 0 0.4rem 1rem;
  font-size: 0.98rem;
  line-height: 1.4;
  color: #57442f;
}
dl {
  margin: auto 0.4rem 0;
  font-size: 0.95rem;
  line-height: 1.5;
}
.price {
  margin-top: 0.4rem;
  font-size: 1.05rem;
}
@media (width <= 1000px) {
  .hand {
    display: flex;
    gap: 0.8rem;
    margin-inline: calc(-1 * var(--gutter));
    padding-inline: var(--gutter);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--gutter);
    overscroll-behavior-x: contain;
  }
  li {
    flex: 0 0 min(76vw, 300px);
    scroll-snap-align: start;
    transform: rotate(calc(var(--i) * 0.6deg))
      translateX(calc(var(--i) * -30px * var(--shut)));
  }
}
</style>
