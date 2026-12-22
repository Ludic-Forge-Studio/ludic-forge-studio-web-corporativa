<script setup lang="ts">
import { ref } from "vue";
import { prefersReducedMotion } from "../composables/useScroll";
const props = defineProps<{ label: string; first?: number }>();
const emit = defineEmits<{ roll: [value: number] }>();
const value = ref(props.first ?? 20);
const rolling = ref(false);
const turns = ref(0);
function roll() {
  if (rolling.value) return;
  const result = 1 + Math.floor(Math.random() * 20);
  if (prefersReducedMotion()) {
    value.value = result;
    return emit("roll", result);
  }
  rolling.value = true;
  turns.value += 1;
  const shuffle = setInterval(
    () => (value.value = 1 + Math.floor(Math.random() * 20)),
    80,
  );
  setTimeout(() => {
    clearInterval(shuffle);
    value.value = result;
    rolling.value = false;
    emit("roll", result);
  }, 850);
}
</script>

<template>
  <button
    type="button"
    class="d20"
    :aria-label="`${value}. ${label}`"
    @click="roll"
  >
    <svg viewBox="0 0 200 220" :style="{ '--t': turns }" :class="{ rolling }">
      <path d="M100 4 192 56v108l-92 52-92-52V56z" fill="#7b2f27" />
      <path d="M100 4 46 70h108z" fill="#c25a4c" />
      <path d="M100 4 8 56l38 14zM100 4l92 52-38 14z" fill="#a8473b" />
      <path d="M8 56v108l38-94zM192 56v108l-38-94z" fill="#8a362d" />
      <path d="M46 70h108l-54 96z" fill="#d06a59" />
      <path d="M46 70 8 164l92 2zM154 70l38 94-92 2z" fill="#9b3f34" />
      <path d="M8 164l92 52v-50zM192 164l-92 52v-50z" fill="#6a2820" />
      <path
        d="M100 4 192 56v108l-92 52-92-52V56zM46 70h108l-54 96zM100 4 46 70M100 4l54 66M8 56l38 14M192 56l-38 14M8 164l38-94M192 164l-38-94M8 164l92 2 92-2M100 166v50"
        fill="none"
        stroke="#f0cdb4"
        stroke-opacity=".35"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <text
        x="100"
        y="119"
        text-anchor="middle"
        font-size="42"
        font-weight="800"
        fill="#fff3e2"
      >
        {{ value }}
      </text>
    </svg>
  </button>
</template>

<style scoped>
.d20 {
  width: clamp(130px, 15vw, 200px);
  padding: 0;
  border: 0;
  background: none;
  & svg {
    width: 100%;
    overflow: visible;
    filter: drop-shadow(0 20px 16px rgb(0 0 0 / 0.55));
    rotate: calc(var(--t) * 360deg);
    transition:
      rotate 850ms cubic-bezier(0.2, 0.7, 0.2, 1),
      translate 300ms var(--ease);
  }
  &:hover svg {
    translate: 0 -6px;
  }
  & .rolling {
    animation: bounce 850ms var(--ease);
  }
}
@keyframes bounce {
  30% {
    translate: 12px -46px;
  }
  62% {
    translate: -4px 0;
  }
  76% {
    translate: 0 -14px;
  }
}
</style>
