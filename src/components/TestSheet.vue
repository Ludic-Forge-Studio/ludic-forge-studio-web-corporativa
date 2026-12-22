<script setup lang="ts">
import { computed } from "vue";
import { tests } from "../data/workshop";
const props = defineProps<{ only?: number }>();
const rows = computed(() => tests.slice(0, props.only));
</script>

<template>
  <ol class="sheet">
    <li v-for="test in rows" :key="test.name">
      <h3>{{ test.name }}</h3>
      <p>{{ test.how }}</p>
      <p class="pass">Pasa si: {{ test.pass.toLowerCase() }}</p>
      <span class="stamp" :class="test.state.replace(' ', '-')">{{
        test.state
      }}</span>
    </li>
  </ol>
</template>

<style scoped>
/* Una hoja del taller encima del banco */
.sheet {
  --ink: #241c15;
  --ink-2: #4d3c2a;
  --line: rgb(105 80 59 / 0.3);
  position: relative;
  padding: clamp(1.6rem, 3vw, 2.6rem) clamp(1.1rem, 3.4vw, 3rem) 1rem;
  background: #ece5d9 var(--grain);
  color: var(--ink);
  box-shadow:
    0 1px 2px rgb(40 22 8 / 0.5),
    0 26px 40px -22px rgb(40 22 8 / 0.75);
  /* Cinta de carpintero */
  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: -15px;
    width: 130px;
    height: 32px;
    translate: -50% 0;
    rotate: -1.5deg;
    background: rgb(217 153 90 / 0.86);
    box-shadow: 0 2px 4px rgb(40 22 8 / 0.3);
  }
}
li:last-child {
  border: 0;
}
li {
  display: grid;
  grid-template-columns: minmax(9rem, 3fr) 5fr 4fr auto;
  gap: 0.4rem 1.75rem;
  align-items: center;
  padding: 1.1rem 0;
  border-bottom: 2px solid var(--line);
}
h3 {
  font-size: clamp(1.6rem, 2.6vw, 2.2rem);
}
.stamp {
  min-width: 7.2rem;
  padding: 0.25rem 0.7rem;
  border: 2px solid currentColor;
  border-radius: 4px;
  color: var(--ink-2);
  font-weight: 680;
  line-height: 1.4;
  text-align: center;
  rotate: -2.5deg;
  &.superada {
    color: var(--forest-deep);
  }
  &.en-curso {
    color: var(--clay);
  }
  &::first-letter {
    text-transform: uppercase;
  }
}
@media (width <= 860px) {
  li {
    grid-template-columns: 1fr auto;
  }
  p {
    grid-column: 1/-1;
  }
  .stamp {
    grid-area: 1/2;
  }
}
</style>
