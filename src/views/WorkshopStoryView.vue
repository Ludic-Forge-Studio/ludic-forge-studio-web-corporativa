<script setup lang="ts">
import { computed, ref } from "vue";
import Btn from "../components/LidButton.vue";
import JointEdge from "../components/JointEdge.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import ProcessStrip from "../components/ProcessStrip.vue";
import ScorePad from "../components/ScorePad.vue";
import TestSheet from "../components/TestSheet.vue";
import VideoSlot from "../components/VideoSlot.vue";
import { useScroll } from "../composables/useScroll";
import { contact, storeOpen } from "../data/site";
import { materials, tests } from "../data/workshop";

const social = [
  { name: "YouTube", url: contact.youtube, text: "El taller y los montajes" },
  { name: "Instagram", url: contact.instagram, text: "Fotos de cada semana" },
  { name: "TikTok", url: contact.tiktok, text: "Virutas y pifias" },
];
const linked = computed(() => social.filter(({ url }) => url));
const passed = tests.filter((test) => test.state === "superada").length;
const road = [
  { name: "Diseño y medidas", state: "hecho" },
  { name: "Primer prototipo de Classic", state: "ahora" },
  { name: "Las nueve pruebas", state: "luego" },
  { name: "Papeles: alta, seguro y seguridad del producto", state: "luego" },
  { name: "Se abre la tienda", state: "luego" },
];
const pair = ref<HTMLElement>();
const drift = useScroll(pair, { mode: "view" });
</script>

<template>
  <section class="intro on-carbon">
    <div class="wrap grid">
      <h1>Nos cansamos de recoger</h1>
      <div class="stack">
        <p class="lead">
          La historia es corta. Partidas largas, un solo comedor y alguien
          diciendo «venga, que hay que cenar». Buscamos una mesa que sirviera
          para las dos cosas y las que nos gustaban costaban un riñón.
        </p>
        <p>
          Así que estamos aprendiendo a hacerlas. En serio, con máquinas, planos
          y muchas tablas mal cortadas. Esta página cuenta en qué punto vamos.
        </p>
      </div>
    </div>
    <div class="wrap">
      <PhotoSlot id="taller" ratio="21 / 9" class="wide" />
    </div>
  </section>

  <section ref="pair" class="section on-brown" :style="{ '--d': drift }">
    <div class="wrap people">
      <article>
        <PhotoSlot id="alex" ratio="4 / 5" />
        <h2>Álex</h2>
        <p class="lead">
          Fabrica y revisa. Si una tapa no entra suave, no sale del taller.
        </p>
      </article>
      <article>
        <PhotoSlot id="jordi" ratio="4 / 5" />
        <h2>Jordi</h2>
        <p class="lead">
          Lleva la web, los pedidos y las cuentas. Si escribes, contesta él.
        </p>
      </article>
    </div>
  </section>

  <ProcessStrip />

  <section class="section on-carbon">
    <div class="wrap">
      <div class="head split">
        <h2>De qué está hecha</h2>
        <p class="lead">
          Pocas cosas y a la vista. Lo que ves en el canto es lo que hay dentro.
        </p>
      </div>
      <div class="materials">
        <article v-for="material in materials" :key="material.name">
          <PhotoSlot :id="material.photo" ratio="1" />
          <div>
            <h3>{{ material.name }}</h3>
            <p>{{ material.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="pruebas" class="section on-wood">
    <JointEdge from="var(--carbon)" />
    <div class="wrap">
      <div class="head split">
        <h2>Nueve maneras de romper una mesa</h2>
        <p class="lead">
          Se las haremos a cada modelo antes de venderlo. De momento lleva
          {{ passed }} de {{ tests.length }}. Iremos cambiando el sello.
        </p>
      </div>
      <TestSheet />
    </div>
  </section>

  <section class="section on-felt" style="--felt: var(--steel)">
    <div class="wrap">
      <div class="head split">
        <h2>El taller en vídeo</h2>
        <p class="lead">
          Grabaremos lo que sale bien y lo que no. Es la mejor forma de ver
          quién hace tu mesa.
        </p>
      </div>
      <div class="videos">
        <VideoSlot id="taller" /><VideoSlot id="asi-se-hace" />
      </div>
      <ul v-if="linked.length" class="social">
        <li v-for="item in linked" :key="item.name">
          <a :href="item.url" target="_blank" rel="noopener"
            ><strong>{{ item.name }}</strong
            >{{ item.text }}</a
          >
        </li>
      </ul>
    </div>
  </section>

  <section v-if="!storeOpen" id="donde-estamos" class="section on-brown">
    <div class="wrap duo">
      <div class="stack sticky">
        <h2>En qué punto estamos</h2>
        <p class="lead">
          Sin fecha, porque aún no la sabemos. Cuando la haya, la pondremos aquí
          y te escribiremos si quieres.
        </p>
        <Btn to="/#avisame">Avísame cuando salga</Btn>
      </div>
      <ol class="road">
        <li v-for="step in road" :key="step.name" :class="step.state">
          <h3>{{ step.name }}</h3>
          <span>{{
            { hecho: "Hecho", ahora: "Estamos aquí", luego: "Pendiente" }[
              step.state
            ]
          }}</span>
        </li>
      </ol>
    </div>
    <div class="wrap duo even blank">
      <div class="stack">
        <h2>La hoja de puntos está en blanco</h2>
        <p class="lead">
          Todavía no hemos vendido ninguna mesa, así que nadie ha podido opinar.
          La nota la pondrá solo quien la compre, y saldrán también las malas.
        </p>
      </div>
      <ScorePad />
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding: clamp(2.5rem, 6vw, 5rem) 0 var(--section);
}
.grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 1.5rem 3rem;
  align-items: end;
  margin-bottom: clamp(2rem, 5vw, 4rem);
}
.wide {
  min-height: 260px;
  width: 100%;
}
.blank {
  align-items: center;
  margin-top: var(--section);
}
/* El nombre pisa la foto por abajo: el encargo sube arriba */
.people {
  --slot-at: flex-start;
  display: grid;
  grid-template-columns: 6fr 5fr;
  gap: clamp(1.5rem, 7vw, 7rem);
  & article:nth-child(2) {
    margin-top: clamp(3rem, 12vw, 11rem);
    transform: translateY(calc((1 - var(--d)) * 120px));
  }
  & h2 {
    position: relative;
    margin: -0.55em 0 0.6rem 1.2rem;
    font-size: clamp(3.6rem, 9vw, 7.5rem);
    line-height: 0.9;
  }
  & .lead {
    padding-left: 1.2rem;
  }
}
.split {
  grid-template-columns: 7fr 5fr;
  align-items: end;
  gap: 1rem 3rem;
}
.materials {
  display: grid;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  & article {
    display: grid;
    grid-template-columns: 1fr 1.6fr;
    gap: clamp(1.25rem, 5vw, 5rem);
    align-items: center;
    &:nth-child(2) {
      grid-template-columns: 1.6fr 1fr;
      & .slot {
        order: 2;
      }
    }
  }
  & h3 {
    margin-bottom: 0.75rem;
    font-size: clamp(2rem, 3.8vw, 3.1rem);
  }
  & p {
    font-size: 1.15rem;
    max-width: 46ch;
  }
}
.videos {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 2rem;
  align-items: end;
}
.social {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 3rem;
  margin-top: 2.5rem;
  & a {
    text-decoration: none;
    &:hover strong {
      text-decoration: underline;
    }
  }
  & strong {
    display: block;
    font-family: var(--display);
    font-size: 2rem;
    line-height: 1.1;
  }
}
/* Un camino de fichas: la vuestra va por la segunda */
.road {
  position: relative;
  padding-left: 3.4rem;
  &::before {
    content: "";
    position: absolute;
    left: 1.05rem;
    top: 1.5rem;
    bottom: 1.5rem;
    border-left: 4px dotted var(--earth);
  }
  & li {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.25rem 1.5rem;
    padding: 1.15rem 0;
    color: var(--ink-2);
    &::before {
      content: "";
      position: absolute;
      left: -3.4rem;
      top: 0.95rem;
      width: 2.3rem;
      height: 2.3rem;
      border-radius: 7px;
      background: #4a3a2d;
      box-shadow:
        inset 0 -3px 0 rgb(0 0 0 / 0.35),
        0 5px 8px -3px rgb(0 0 0 / 0.7);
    }
  }
  & h3 {
    font-size: 1.9rem;
    color: inherit;
  }
  & .hecho {
    &::before {
      background: var(--forest) var(--felt-noise);
    }
  }
  & .ahora {
    color: var(--ink);
    &::before {
      background: var(--amber);
      animation: hop 2.6s var(--ease) infinite;
    }
    & span {
      font-weight: 650;
      color: var(--amber-hi);
    }
  }
}
@keyframes hop {
  0%,
  55%,
  100% {
    transform: none;
  }
  25% {
    transform: translateY(-10px);
  }
}
@media (width <= 900px) {
  .grid,
  .split,
  .videos {
    grid-template-columns: minmax(0, 1fr);
  }
  .materials article,
  .materials article:nth-child(2) {
    grid-template-columns: minmax(0, 1fr);
    & .slot {
      order: 0;
      aspect-ratio: 16 / 9 !important;
    }
  }
  .people {
    gap: 1rem;
    & .lead {
      padding-left: 0;
      font-size: 1rem;
    }
    & h2 {
      margin-left: 0.4rem;
    }
  }
}
</style>
