<script setup lang="ts">
import { computed, ref } from "vue";
import { easeInOut, span, useScroll } from "../composables/useScroll";
import DinnerSpread from "./DinnerSpread.vue";
import GameSpread from "./GameSpread.vue";
import TopTable from "./TopTable.vue";

const moments = [
  {
    hour: "13:30",
    title: "Coméis",
    text: "Seis platos, el pan en medio y nadie diría que ahí debajo cabe una partida.",
    // Suelo, luz que entra y sombra general.
    floor: "#b98f62",
    light: "rgb(255 244 220 / 0.5)",
    dark: 0,
    ink: "#211811",
  },
  {
    hour: "16:00",
    title: "Jugáis",
    text: "Fuera las tapas. El tapete queda más bajo que el canto, así que los dados no se escapan.",
    floor: "#e2b177",
    light: "rgb(255 196 112 / 0.5)",
    dark: 0,
    ink: "#1b120b",
  },
  {
    hour: "21:00",
    title: "Cenáis",
    text: "Las tapas vuelven a su sitio. La partida se queda como estaba, debajo de las pizzas.",
    floor: "#4a3423",
    light: "rgb(255 160 80 / 0.12)",
    dark: 0.42,
    ink: "#f3ecdf",
  },
  {
    hour: "22:30",
    title: "Seguís",
    text: "Nadie ha tenido que hacer fotos para acordarse de dónde iba cada ficha.",
    floor: "#241b14",
    light: "rgb(255 178 92 / 0.0)",
    dark: 0.55,
    ink: "#f3ecdf",
  },
];

const track = ref<HTMLElement>();
const progress = useScroll(track, { mode: "pin", still: 0 });
// Cuatro momentos: las tapas salen, vuelven y salen otra vez.
const current = computed(
  () => [0.22, 0.48, 0.79].filter((at) => progress.value >= at).length,
);
const lids = computed(() =>
  [0, 1, 2].map((i) => {
    const move = (from: number, order: number) =>
      easeInOut(
        span(progress.value, from + order * 0.03, from + 0.1 + order * 0.03),
      );
    return move(0.2, 2 - i) - move(0.45, i) + move(0.78, 2 - i);
  }),
);
const lunch = computed(() => 1 - span(progress.value, 0.13, 0.19));
const dinner = computed(
  () =>
    span(progress.value, 0.6, 0.65) * (1 - span(progress.value, 0.73, 0.78)),
);
const lamp = computed(() => span(progress.value, 0.5, 0.72));
const go = (index: number) => {
  const box = track.value!.getBoundingClientRect();
  const stops = [0, 0.4, 0.69, 1];
  scrollTo({
    top: scrollY + box.top + (box.height - innerHeight) * stops[index],
  });
};
</script>

<template>
  <section
    ref="track"
    class="track"
    :style="{
      '--floor': moments[current].floor,
      '--light': moments[current].light,
      '--dark': moments[current].dark,
      '--lamp': lamp,
      '--ink': moments[current].ink,
    }"
    aria-labelledby="sabado"
  >
    <div class="stage">
      <div class="sun" aria-hidden="true"></div>
      <div class="copy">
        <h2 id="sabado">Un sábado en la misma mesa</h2>
        <div class="moments">
          <article
            v-for="(moment, i) in moments"
            :key="moment.hour"
            :class="{ on: i === current }"
          >
            <p class="hour">{{ moment.hour }}</p>
            <h3>{{ moment.title }}</h3>
            <p>{{ moment.text }}</p>
          </article>
        </div>
        <div class="dial" role="group" aria-label="Ir a una hora">
          <button
            v-for="(moment, i) in moments"
            :key="moment.hour"
            type="button"
            class="num"
            :aria-current="i === current ? 'step' : undefined"
            @click="go(i)"
          >
            {{ moment.hour }}
          </button>
        </div>
      </div>
      <div class="view" aria-hidden="true">
        <TopTable
          :outer="[160, 100]"
          :inner="[140, 80]"
          :lids="lids"
          :chairs="[3, 0, 3, 0]"
        >
          <GameSpread class="spread" />
          <template #top>
            <DinnerSpread
              class="spread over"
              :style="{ opacity: lunch, scale: 1 + (1 - lunch) * 0.06 }"
            />
            <DinnerSpread
              night
              class="spread over"
              :style="{ opacity: dinner, scale: 1 + (1 - dinner) * 0.06 }"
            />
          </template>
        </TopTable>
        <div class="lamp"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.track {
  height: 480svh;
  color: var(--ink);
}
.stage {
  position: sticky;
  top: 0;
  display: grid;
  grid-template-columns: minmax(300px, 4fr) 8fr;
  align-items: center;
  gap: 2rem;
  height: 100svh;
  padding: var(--header) 0 0 var(--gutter);
  overflow: hidden;
  background: var(--floor);
  transition: background-color 900ms var(--ease);
  isolation: isolate;
}
/* Suelo de tarima, con la foto del roble mezclada */
.stage::before {
  content: "";
  position: absolute;
  z-index: -2;
  inset: 0;
  background: var(--plank) 0 0 / 900px;
  mix-blend-mode: multiply;
  opacity: 0.55;
}
/* La ventana: un rectángulo de luz que cruza el suelo */
.sun {
  position: absolute;
  z-index: -1;
  inset: -20% -10%;
  background: linear-gradient(
    102deg,
    transparent 34%,
    var(--light) 34.6% 47%,
    transparent 47.6% 50%,
    var(--light) 50.6% 63%,
    transparent 63.6%
  );
  filter: blur(6px);
  transition: opacity 900ms;
}
.copy {
  z-index: 3;
  display: grid;
  gap: clamp(1.5rem, 4vh, 3rem);
  & h2 {
    max-width: 9ch;
    transition: color 200ms;
  }
}
.moments {
  display: grid;
}
article {
  grid-area: 1/1;
  opacity: 0;
  visibility: hidden;
  clip-path: inset(0 0 100%);
  transition:
    opacity 300ms,
    clip-path 700ms var(--ease),
    visibility 300ms;
  &.on {
    opacity: 1;
    visibility: visible;
    clip-path: inset(0 0 -10%);
  }
  & p:last-child {
    max-width: 34ch;
    margin-top: 0.5rem;
    font-size: 1.12rem;
    color: var(--ink);
  }
}
.hour {
  font-family: var(--sans);
  font-size: clamp(3.2rem, 6.4vw, 5.6rem);
  font-stretch: 118%;
  font-weight: 780;
  font-variant-numeric: lining-nums tabular-nums;
  line-height: 1;
  letter-spacing: -0.035em;
  color: var(--ink);
}
article h3 {
  margin-top: 0.4rem;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
}
.dial {
  display: flex;
  gap: 0.4rem;
  & button {
    min-height: 44px;
    padding: 0 0.7rem;
    border: 0;
    border-radius: 5px;
    background: none;
    color: var(--ink);
    &:hover {
      box-shadow: inset 0 0 0 2px currentColor;
    }
    &[aria-current] {
      background: var(--ink);
      color: var(--floor);
    }
  }
}
.view {
  container-type: size;
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
  --u: min(100cqw / 238, 100cqh / 164);
}
.spread {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.over {
  z-index: 2;
}
.view::after {
  content: "";
  position: absolute;
  inset: -20% -20% -20% -80%;
  background: #0d0a14;
  opacity: var(--dark);
  mix-blend-mode: multiply;
  transition: opacity 900ms;
  pointer-events: none;
}
.lamp {
  position: absolute;
  z-index: 4;
  left: calc(80 * var(--u));
  top: 50%;
  width: calc(290 * var(--u));
  aspect-ratio: 1;
  translate: -50% -50%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgb(255 196 120 / 0.75),
    rgb(255 160 80 / 0.28) 38%,
    transparent 66%
  );
  mix-blend-mode: soft-light;
  opacity: var(--lamp);
}
@media (width <= 900px) {
  .stage {
    grid-template: auto minmax(0, 1fr) / 1fr;
    gap: 0.5rem;
    padding: calc(var(--header) + 1.4rem) var(--gutter) 1rem;
  }
  .copy {
    gap: 0.9rem;
    & h2 {
      max-width: none;
      font-size: 2.1rem;
    }
  }
  .hour {
    font-size: 3rem;
  }
  article h3 {
    margin-top: 0.1rem;
    font-size: 1.6rem;
  }
  article p:last-child {
    margin-top: 0.2rem;
    font-size: 1.02rem;
  }
  .view {
    --u: min(100cqw / 172, 100cqh / 170);
    justify-content: center;
  }
  .lamp {
    left: 50%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .track {
    height: auto;
  }
  .stage {
    position: relative;
    height: auto;
    min-height: 90svh;
    grid-template-columns: 1fr;
    padding-block: 4rem;
  }
  .view {
    height: 60svh;
  }
  .moments {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
  }
  article {
    grid-area: auto;
    opacity: 1;
    visibility: visible;
    clip-path: none;
  }
  .dial {
    display: none;
  }
}
</style>
