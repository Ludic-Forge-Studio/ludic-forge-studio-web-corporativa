<script setup lang="ts">
import { footer, legal } from "../content";
import ForgeMark from "./ForgeMark.vue";
</script>

<template>
  <footer class="ff">
    <div class="lf-wrap ff-grid">
      <div class="ff-brand">
        <RouterLink to="/" aria-label="LudicForge Studio, inicio"
          ><ForgeMark :size="40"
        /></RouterLink>
        <p>Una forja donde nacen las próximas aventuras.</p>
      </div>
      <nav v-for="group in footer" :key="group.title" :aria-label="group.title">
        <h2>{{ group.title }}</h2>
        <RouterLink v-for="[label, url] in group.links" :key="url" :to="url">{{
          label
        }}</RouterLink>
      </nav>
    </div>
    <div class="lf-wrap ff-legal">
      <span>© {{ new Date().getFullYear() }} LudicForge Studio</span>
      <nav aria-label="Legal">
        <RouterLink v-if="$route.path !== '/en'" to="/en" lang="en"
          >English</RouterLink
        >
        <RouterLink v-else to="/" lang="es">Español</RouterLink>
        <RouterLink v-for="[label, url] in legal" :key="url" :to="url">{{
          label
        }}</RouterLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.ff {
  background: #12100f var(--lf-grain);
  border-top: 1px solid var(--lf-iron);
  padding-top: clamp(3.5rem, 7vw, 6rem);
}
.ff-grid {
  display: grid;
  grid-template-columns: 1.6fr repeat(4, 1fr);
  gap: 2.5rem;
  padding-bottom: 3.5rem;
}
.ff-brand p {
  margin-top: 1.2rem;
  max-width: 24ch;
  font-family: var(--lf-display);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.05;
  text-transform: uppercase;
  color: var(--lf-wood);
}
.ff nav {
  display: grid;
  align-content: start;
  gap: 0.15rem;
  & h2 {
    font-family: var(--lf-sans);
    font-size: var(--lf-fs-label);
    font-weight: 650;
    font-stretch: 115%;
    letter-spacing: 0.12em;
    color: var(--lf-text-soft);
    margin-bottom: 0.7rem;
  }
  & a {
    padding-block: 0.3rem;
    color: var(--lf-parchment);
    font-size: 0.95rem;
    transition: color var(--lf-fast);
    &:hover {
      color: var(--lf-amber-hot);
    }
  }
}
.ff-legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.4rem 2rem;
  border-top: 1px solid var(--lf-iron);
  font-size: var(--lf-fs-small);
  color: var(--lf-text-soft);
  & nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.4rem;
  }
  & a {
    font-size: var(--lf-fs-small);
    color: var(--lf-text-soft);
  }
}
@media (width <= 980px) {
  .ff-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ff-brand {
    grid-column: 1 / -1;
  }
}
@media (width <= 480px) {
  .ff-grid {
    grid-template-columns: 1fr;
  }
}
</style>
