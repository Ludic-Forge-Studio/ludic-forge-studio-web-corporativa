<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useScroll } from "../composables/useScroll";
import { steps } from "../data/workshop";
import ProcessDrawing from "./ProcessDrawing.vue";

// El banco de trabajo: la página se para y los pasos pasan de lado.
const track = ref<HTMLElement>();
const strip = ref<HTMLElement>();
const travel = ref(0);
const progress = useScroll(track, { mode: "pin", still: 0 });
let resizer: ResizeObserver | undefined;
onMounted(() => {
  resizer = new ResizeObserver(() => {
    travel.value = Math.max(0, strip.value!.scrollWidth - innerWidth);
  });
  resizer.observe(strip.value!);
});
onBeforeUnmount(() => resizer?.disconnect());
</script>

<template>
  <section
    ref="track"
    class="track on-wood"
    :style="{ '--travel': travel + 'px' }"
    aria-labelledby="proceso"
  >
    <div class="stage">
      <h2 id="proceso" class="wrap">De un tablero a tu mesa</h2>
      <ol
        ref="strip"
        class="strip"
        tabindex="0"
        :style="{ '--x': -progress * travel + 'px' }"
      >
        <li v-for="(step, i) in steps" :key="step.name">
          <div class="art"><ProcessDrawing :step="i" /></div>
          <h3>
            <span class="num">{{ i + 1 }}</span>{{ step.name }}
          </h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.track {
  height: calc(100svh + var(--travel) * 1.1);
}
.stage {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(1.5rem, 5vh, 3.5rem);
  height: 100svh;
  padding-top: var(--header);
  overflow: hidden;
}
.strip {
  display: flex;
  gap: clamp(1.5rem, 3vw, 3rem);
  width: max-content;
  padding-inline: max(var(--gutter), calc((100vw - var(--wrap)) / 2));
  transform: translateX(var(--x));
}
li {
  width: min(78vw, 430px);
}
.art {
  margin-bottom: 1.4rem;
  border-radius: 8px;
  background: #2a211a var(--grain);
  box-shadow:
    inset 0 5px 14px rgb(0 0 0 / 0.7),
    0 1px 0 rgb(255 236 205 / 0.5);
}
h3 {
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  margin-bottom: 0.4rem;
  font-size: 1.85rem;
  & span {
    font-size: 1.15rem;
  }
}
@media (width <= 760px), (prefers-reduced-motion: reduce) {
  .track {
    height: auto;
    padding-block: var(--section);
  }
  .stage {
    position: static;
    height: auto;
    padding: 0;
  }
  .strip {
    width: auto;
    transform: none;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--gutter);
    padding-bottom: 1rem;
    & li {
      flex: none;
      scroll-snap-align: start;
    }
  }
}
</style>
