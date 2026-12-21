<script setup lang="ts">
import ForgeFooter from "./forge/ForgeFooter.vue";
import ForgeHeader from "./forge/ForgeHeader.vue";
</script>

<template>
  <div class="forge">
    <a class="skip" href="#main">Saltar al contenido</a>
    <ForgeHeader />
    <main id="main" tabindex="-1"><RouterView /></main>
    <ForgeFooter />
  </div>
</template>
