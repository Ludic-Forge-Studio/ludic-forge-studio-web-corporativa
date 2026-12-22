<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { legalPages } from "../data/legal";
const route = useRoute();
const page = computed(() => legalPages[String(route.params.slug)]);
</script>

<template>
  <section class="legal on-carbon">
    <div class="wrap duo">
      <div class="stack sticky">
        <h1>{{ page.title }}</h1>
        <p class="lead">{{ page.intro }}</p>
        <nav aria-label="Páginas legales">
          <RouterLink
            v-for="(item, slug) in legalPages"
            :key="slug"
            :to="`/legal/${slug}`"
            >{{ item.title }}</RouterLink
          >
        </nav>
      </div>
      <div>
        <section v-for="block in page.blocks" :key="block.title">
          <h2>{{ block.title }}</h2>
          <p v-for="text in block.text" :key="text">{{ text }}</p>
        </section>
        <p v-if="page.draft" class="small">
          Texto provisional, pendiente de revisar antes de abrir la tienda.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.legal {
  padding: clamp(2.5rem, 6vw, 5rem) 0 var(--section);
}
h1 {
  font-size: clamp(2.6rem, 5vw, 4rem);
}
section section {
  margin-bottom: 2.5rem;
}
h2 {
  margin-bottom: 0.7rem;
  font-size: 1.9rem;
}
p + p {
  margin-top: 0.8rem;
}
nav {
  display: grid;
  gap: 0.1rem;
  & a {
    padding: 0.35rem 0;
    color: var(--ink-2);
    text-decoration: none;
    &:hover,
    &.router-link-exact-active {
      color: var(--ink);
      text-decoration: underline;
      text-decoration-color: var(--amber);
      text-decoration-thickness: 2px;
      text-underline-offset: 0.3em;
    }
  }
}
</style>
