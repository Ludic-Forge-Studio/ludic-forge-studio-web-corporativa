<template>
  <span class="mark">
    <!-- Sello provisional: un bloque de madera que también es un dado. -->
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 3.5 35 12 20 20.5 5 12z" fill="#d6ad78" />
      <path d="M5 12l15 8.5v16L5 28z" fill="#a87643" />
      <path d="M35 12 20 20.5v16L35 28z" fill="#7f5630" />
      <ellipse cx="20" cy="12" rx="2.7" ry="1.5" fill="#211811" />
      <g fill="#211811">
        <ellipse cx="9.4" cy="19" rx="1.2" ry="1.7" />
        <ellipse cx="15.4" cy="29.4" rx="1.2" ry="1.7" />
        <ellipse cx="24.4" cy="22.6" rx="1.2" ry="1.7" />
        <ellipse cx="27.5" cy="24.4" rx="1.2" ry="1.7" />
        <ellipse cx="30.7" cy="26" rx="1.2" ry="1.7" />
      </g>
    </svg>
    <span class="word">LudicForge</span>
  </span>
</template>

<style scoped>
.mark {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}
.word {
  font-family: var(--display);
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.01em;
  color: var(--parch);
}
</style>
