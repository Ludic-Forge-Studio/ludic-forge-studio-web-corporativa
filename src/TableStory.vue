<script setup lang="ts">
import { ref } from "vue";
import { imagery } from "./catalog";
import DieFace from "./forge/DieFace.vue";

type Mode = "comedor" | "juego";
const selected = ref<Mode | null>(null);
const modes: { id: Mode; label: string; title: string; text: string }[] = [
  {
    id: "comedor",
    label: "Comedor",
    title: "Tablero cerrado",
    text: "Las tapas cubren el foso y la mesa vuelve a ser la de todos los días.",
  },
  {
    id: "juego",
    label: "Partida",
    title: "Foso a la vista",
    text: "Retiras las tapas y aparece una superficie de juego rebajada, lista para desplegar.",
  },
];
</script>

<template>
  <section id="transformacion" class="ts">
    <div class="lf-wrap lf-section ts-grid">
      <div class="ts-copy">
        <p class="lf-kicker"><DieFace :value="2" />El concepto Classic</p>
        <h2>Del comedor<br />a la partida.</h2>
        <p class="lf-lead">
          El diseño explora un tablero de comedor desmontable que deja al
          descubierto una superficie de juego rebajada.
        </p>

        <div class="ts-switch" role="group" aria-label="Modo de la mesa">
          <button
            v-for="mode in modes"
            :key="mode.id"
            type="button"
            :class="'is-' + mode.id"
            :aria-pressed="selected === mode.id"
            @click="selected = mode.id"
          >
            {{ mode.label }}
          </button>
        </div>

        <dl class="ts-modes">
          <div
            v-for="mode in modes"
            :key="mode.id"
            :class="{ dim: selected && selected !== mode.id }"
          >
            <dt>{{ mode.title }}</dt>
            <dd>{{ mode.text }}</dd>
          </div>
        </dl>
      </div>

      <figure class="ts-figure" :data-mode="selected ?? 'scroll'">
        <div class="ts-frame">
          <img
            :src="imagery.comedor"
            alt="Render de Classic cerrada como mesa de comedor"
            width="412"
            height="412"
            loading="lazy"
          />
          <img
            class="ts-open"
            :src="imagery.juego"
            alt="Render de Classic con las tapas retiradas y el foso de juego a la vista"
            width="412"
            height="412"
            loading="lazy"
          />
          <span class="ts-tag ts-tag--left">Comedor</span>
          <span class="ts-tag ts-tag--right">Partida</span>
        </div>
        <figcaption aria-live="polite">
          <span v-if="selected === 'comedor'">Comedor · Tablero cerrado.</span>
          <span v-else-if="selected === 'juego'"
            >Partida · Superficie rebajada a la vista.</span
          >
          <span v-else>Comedor y partida, la misma mesa.</span>
          Renders conceptuales.
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.ts {
  scroll-margin-top: var(--header);
  background: var(--lf-brown) var(--lf-grain);
  border-block: 1px solid var(--lf-iron);
}
.ts-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: center;
}
.ts-copy .lf-lead {
  margin-top: 1.4rem;
}
.ts-switch {
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 2.2rem;
  padding: 4px;
  gap: 4px;
  background: var(--lf-carbon);
  border-radius: 6px;
  box-shadow:
    inset 0 2px 6px rgb(0 0 0 / 0.6),
    0 1px 0 rgb(255 236 210 / 0.06);
  & button {
    min-width: 9.5rem;
    min-height: 50px;
    padding: 0.7rem 1.2rem;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--lf-text-soft);
    font-weight: 700;
    font-stretch: 112%;
    font-size: 0.86rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition:
      background var(--lf-fast),
      color var(--lf-fast),
      box-shadow var(--lf-fast);
    &:hover {
      color: var(--lf-parchment);
    }
    &[aria-pressed="true"] {
      color: var(--lf-parchment);
      box-shadow:
        inset 0 1px 0 rgb(255 240 220 / 0.25),
        inset 0 -2px 0 rgb(0 0 0 / 0.25),
        0 6px 14px -8px rgb(0 0 0 / 0.9);
    }
    &.is-comedor[aria-pressed="true"] {
      background: var(--lf-earth);
    }
    &.is-juego[aria-pressed="true"] {
      background: var(--lf-forest) var(--lf-felt);
    }
  }
}
.ts-modes {
  display: grid;
  gap: 1.2rem;
  margin: 2rem 0 0;
  max-width: 44ch;
  & div {
    padding-left: 1rem;
    border-left: 1px solid var(--lf-iron-hi);
    transition: opacity var(--lf-fast);
  }
  & .dim {
    opacity: 0.45;
  }
  & dt {
    font-family: var(--lf-display);
    font-size: 1.35rem;
    font-weight: 750;
    text-transform: uppercase;
    color: var(--lf-wood-hi);
  }
  & dd {
    margin: 0.2rem 0 0;
    color: var(--lf-text-soft);
  }
}

/* Marco de madera con canto de hierro: la mesa vista desde arriba */
.ts-frame {
  position: relative;
  display: grid;
  padding: clamp(10px, 1.6vw, 18px);
  background: var(--lf-earth) var(--lf-grain);
  border-radius: 6px;
  box-shadow:
    inset 0 1px 0 rgb(255 236 210 / 0.18),
    inset 0 -2px 0 rgb(0 0 0 / 0.3),
    0 40px 70px -35px rgb(0 0 0 / 0.95);
  & img {
    grid-area: 1 / 1;
    aspect-ratio: 1;
    border-radius: 2px;
    box-shadow: 0 0 0 1px rgb(0 0 0 / 0.5);
  }
}
.ts-open {
  clip-path: inset(0 0 0 50%);
  transition: clip-path var(--lf-slow);
}
[data-mode="comedor"] .ts-open {
  clip-path: inset(0 0 0 100%);
}
[data-mode="juego"] .ts-open {
  clip-path: inset(0 0 0 0);
}
.ts-tag {
  position: absolute;
  bottom: clamp(20px, 2.6vw, 30px);
  padding: 0.3rem 0.6rem;
  border-radius: 2px;
  font-size: 0.72rem;
  font-weight: 700;
  font-stretch: 115%;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lf-parchment);
  background: rgb(25 23 21 / 0.82);
  transition: opacity var(--lf-fast);
}
.ts-tag--left {
  left: clamp(20px, 2.6vw, 30px);
}
.ts-tag--right {
  right: clamp(20px, 2.6vw, 30px);
  background: var(--lf-forest);
}
[data-mode="comedor"] .ts-tag--right,
[data-mode="juego"] .ts-tag--left {
  opacity: 0;
}
.ts-figure figcaption {
  margin-top: 1rem;
  font-size: var(--lf-fs-small);
  color: var(--lf-text-soft);
}

@keyframes uncover-table {
  from {
    clip-path: inset(0 0 0 100%);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-mode="scroll"] .ts-open {
      animation: uncover-table linear both;
      animation-timeline: view();
      animation-range: entry 30% cover 60%;
    }
  }
}

@media (width <= 860px) {
  .ts-grid {
    grid-template-columns: 1fr;
  }
  .ts-switch {
    display: grid;
    & button {
      min-width: 0;
    }
  }
}
</style>
