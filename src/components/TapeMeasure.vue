<script setup lang="ts">
import { computed, ref } from "vue";
import { easeInOut, span, useScroll } from "../composables/useScroll";
// Una cinta métrica que se estira al bajar y marca lo que importa.
const props = defineProps<{
  marks: { cm: number; text: string; strong?: boolean }[];
}>();
const root = ref<HTMLElement>();
const progress = useScroll(root, { mode: "view" });
const max = computed(() => Math.max(...props.marks.map(({ cm }) => cm)) + 12);
const length = computed(
  () => easeInOut(span(progress.value, 0.12, 0.95)) * max.value,
);
const numbers = computed(() =>
  Array.from({ length: Math.floor(max.value / 10) }, (_, i) => (i + 1) * 10),
);
</script>

<template>
  <div ref="root" class="tape" :style="{ '--max': max, '--at': length }">
    <ul>
      <li
        v-for="(mark, i) in marks"
        :key="mark.cm"
        :class="{ on: length >= mark.cm, strong: mark.strong, low: i % 2 }"
        :style="{ '--cm': mark.cm }"
      >
        <b class="num">{{ mark.cm }} cm</b>{{ mark.text }}
      </li>
    </ul>
    <div class="blade" aria-hidden="true">
      <span v-for="n in numbers" :key="n" class="num" :style="{ '--cm': n }">{{
        n
      }}</span>
    </div>
    <i class="hook" aria-hidden="true"></i>
  </div>
</template>

<style scoped>
.tape {
  --unit: calc((100vw - var(--gutter) * 2) / var(--max));
  position: relative;
  padding: 7.5rem 0 7.5rem;
  overflow: clip;
}
.blade,
.hook {
  position: absolute;
  top: 50%;
  height: 58px;
  translate: 0 -50%;
}
.blade {
  left: 0;
  width: calc(var(--gutter) + var(--at) * var(--unit));
  overflow: hidden;
  background:
    repeating-linear-gradient(
        90deg,
        #211811 0 2px,
        transparent 2px calc(10 * var(--unit))
      )
      var(--gutter) 0 / 100% 60% no-repeat,
    repeating-linear-gradient(
        90deg,
        #211811 0 1px,
        transparent 1px calc(1 * var(--unit))
      )
      var(--gutter) 0 / 100% 26% no-repeat,
    linear-gradient(#e2ab4c, #f0c26a 45%, #c98f35);
  box-shadow: 0 16px 20px -10px rgb(0 0 0 / 0.7);
  & span {
    position: absolute;
    bottom: 5px;
    left: calc(var(--gutter) + var(--cm) * var(--unit));
    translate: -115% 0;
    color: #211811;
    font-size: clamp(0.6rem, 1.3vw, 1rem);
  }
}
.hook {
  left: calc(var(--gutter) + var(--at) * var(--unit));
  width: 9px;
  height: 74px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(#cfcbc2, #7f7b74);
}
li {
  position: absolute;
  z-index: 1;
  left: calc(var(--gutter) + var(--cm) * var(--unit));
  bottom: calc(50% + 40px);
  width: max-content;
  max-width: 15ch;
  padding-right: 0.7rem;
  border-right: 2px solid currentColor;
  color: var(--ink);
  font-size: 0.98rem;
  line-height: 1.3;
  text-align: right;
  opacity: 0.18;
  transform: translateX(-100%);
  transition: opacity 400ms;
  & b {
    display: block;
    font-size: 1.3rem;
  }
  &.low {
    bottom: auto;
    top: calc(50% + 46px);
  }
  &.on {
    opacity: 1;
  }
  &.strong b {
    color: var(--amber-hi);
  }
}
@media (width <= 700px) {
  .tape {
    padding-block: 9.5rem;
  }
  li b {
    white-space: nowrap;
  }
  li {
    width: min-content;
    padding-right: 0.4rem;
    font-size: 0.74rem;
    & b {
      font-size: 1rem;
    }
  }
  .blade span:nth-child(odd) {
    display: none;
  }
}
</style>
