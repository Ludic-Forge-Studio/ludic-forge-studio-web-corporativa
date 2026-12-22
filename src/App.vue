<script setup lang="ts">
import SiteFooter from "./components/SiteFooter.vue";
import SiteHeader from "./components/SiteHeader.vue";
</script>

<template>
  <a class="skip" href="#main">Saltar al contenido</a>
  <SiteHeader />
  <main id="main" tabindex="-1"><RouterView /></main>
  <SiteFooter />
</template>
