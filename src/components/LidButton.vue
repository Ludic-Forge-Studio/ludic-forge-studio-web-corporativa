<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
// El botón es una tapa: al pasar por encima se desliza y asoma el tapete.
const props = defineProps<{
  to?: string;
  href?: string;
  type?: "button" | "submit";
  variant?: "quiet";
  busy?: boolean;
  disabled?: boolean;
}>();
const tag = computed(() =>
  props.to ? RouterLink : props.href ? "a" : "button",
);
const bindings = computed(() =>
  props.to
    ? { to: props.to }
    : props.href
      ? { href: props.href, target: "_blank", rel: "noopener" }
      : {
          type: props.type ?? "button",
          disabled: props.disabled || props.busy,
          "aria-busy": props.busy || undefined,
        },
);
</script>

<template>
  <component :is="tag" class="btn" :class="variant" v-bind="bindings">
    <span><slot /></span>
  </component>
</template>

<style scoped>
.btn {
  display: inline-block;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: var(--felt) var(--felt-noise);
  box-shadow:
    inset 0 3px 6px rgb(0 0 0 / 0.55),
    0 12px 22px -14px rgb(0 0 0 / 0.8);
  color: var(--carbon);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  overflow: hidden;
  & span {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    min-height: 54px;
    padding: 0.7rem 1.5rem 0.75rem;
    border-radius: inherit;
    background: var(--amber);
    box-shadow:
      inset 0 1px 0 rgb(255 238 212 / 0.5),
      inset 0 -3px 0 rgb(66 32 8 / 0.32),
      -6px 0 10px -4px rgb(0 0 0 / 0.5);
    transition:
      transform 420ms var(--ease),
      background 200ms;
  }
  &:hover:not(:disabled) span {
    transform: translateX(14px);
    background: var(--amber-hi);
  }
  &:active:not(:disabled) span {
    transform: translateX(6px);
  }
  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
  &[aria-busy] {
    cursor: progress;
  }
}
.quiet {
  background: none;
  box-shadow: inset 0 0 0 2px var(--line);
  color: var(--ink);
  & span {
    background: none;
    box-shadow: none;
  }
  &:hover:not(:disabled) {
    box-shadow: inset 0 0 0 2px var(--ink);
    & span {
      transform: none;
      background: none;
    }
  }
}
.on-felt .btn:not(.quiet) {
  --felt: var(--carbon);
}
</style>
