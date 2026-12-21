<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 34 });
</script>

<template>
  <span class="mark">
    <!-- Sello: bloque de madera visto en isométrico que también es un dado;
         la chispa ámbar es el golpe de forja. -->
    <svg
      class="mark-seal"
      :width="size"
      :height="size"
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <path
        d="M20 3.5 35 12v16l-15 8.5L5 28V12z"
        fill="var(--lf-brown-2)"
        stroke="var(--lf-wood)"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <path
        d="M5 12l15 8.5L35 12M20 20.5V36.5"
        fill="none"
        stroke="var(--lf-wood)"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <ellipse cx="20" cy="11.8" rx="2.6" ry="1.5" fill="var(--lf-amber)" />
      <circle cx="11" cy="21.5" r="1.4" fill="var(--lf-wood)" />
      <circle cx="14.5" cy="27" r="1.4" fill="var(--lf-wood)" />
      <circle cx="25.5" cy="23" r="1.4" fill="var(--lf-wood)" />
      <circle cx="29" cy="28.5" r="1.4" fill="var(--lf-wood)" />
    </svg>
    <span class="mark-word">
      <span class="mark-name">Ludic<b>Forge</b></span>
      <span class="mark-studio">Studio</span>
    </span>
  </span>
</template>

<style scoped>
.mark {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--lf-parchment);
}
.mark-word {
  display: grid;
  line-height: 0.9;
}
.mark-name {
  font-family: var(--lf-display);
  font-size: 1.55rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  & b {
    font-weight: 800;
    color: var(--lf-wood);
  }
}
.mark-studio {
  font-family: var(--lf-sans);
  font-size: 0.6rem;
  font-weight: 650;
  font-stretch: 125%;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: var(--lf-text-soft);
}
</style>
