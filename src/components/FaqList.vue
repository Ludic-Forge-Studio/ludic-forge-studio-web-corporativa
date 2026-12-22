<script setup lang="ts">
import type { Faq } from "../data/faqs";
defineProps<{ items: Faq[] }>();
</script>

<template>
  <div class="faqs">
    <details v-for="item in items" :key="item.q">
      <summary>{{ item.q }}</summary>
      <div>
        <p>{{ item.a }}</p>
        <RouterLink v-if="item.link" class="link" :to="item.link.to">{{
          item.link.text
        }}</RouterLink>
      </div>
    </details>
  </div>
</template>

<style scoped>
.faqs {
  interpolate-size: allow-keywords;
}
details {
  border-bottom: 1px solid var(--line);
  &::details-content {
    height: 0;
    overflow: clip;
    transition:
      height 420ms var(--ease),
      content-visibility 420ms allow-discrete;
  }
  &[open]::details-content {
    height: auto;
  }
  &:first-child {
    border-top: 1px solid var(--line);
  }
}
summary {
  position: relative;
  padding: 1.15rem 3rem 1.15rem 0;
  font-size: 1.14rem;
  font-weight: 620;
  line-height: 1.35;
  color: var(--ink);
  cursor: pointer;
  list-style: none;
  &::-webkit-details-marker {
    display: none;
  }
  /* Dos listones que se cruzan */
  &::before,
  &::after {
    content: "";
    position: absolute;
    right: 0.4rem;
    top: 50%;
    width: 18px;
    height: 3px;
    background: currentColor;
    transition: rotate 420ms var(--ease);
  }
  &::after {
    rotate: 90deg;
  }
  [open] > &::after {
    rotate: 0deg;
  }
}
details > div {
  padding: 0 3rem 1.35rem 0;
}
</style>
