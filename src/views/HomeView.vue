<!--
THESIS: la web es la mesa. Cada sección es una superficie de verdad y se maneja
como tal: se quita la tapa, se abre la mano de cartas, se desliza la pieza. No
es una portada con foto a un lado, texto al otro y tarjetas con iconos debajo.
OWN-WORLD: roble fotografiado, tapetes verde, arcilla y acero a sangre, carbón;
Grenze tallada en caja baja; uniones de cola de milano entre superficies.
STORY: qué es, para qué me sirve, cuál, si cabe, qué se le añade y quién la
hace. Acaba en «Avísame» o en comprar.
FIRST VIEWPORT: titular enorme sobre pared oscura, la mesa asoma por abajo a
todo el ancho, dos botones a la izquierda y el precio a la derecha. Al bajar, la
cámara desciende y la mesa se abre.
FORM: una sola mesa recorrida de arriba abajo. Fijada por el encargo.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Btn from "../components/LidButton.vue";
import CardHand from "../components/CardHand.vue";
import CloseBand from "../components/CloseBand.vue";
import FaqList from "../components/FaqList.vue";
import FitPlanner from "../components/FitPlanner.vue";
import JointEdge from "../components/JointEdge.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import ProofBlock from "../components/ProofBlock.vue";
import RailPlay from "../components/RailPlay.vue";
import SaturdayScene from "../components/SaturdayScene.vue";
import TestSheet from "../components/TestSheet.vue";
import {
  prefersReducedMotion,
  span,
  useScroll,
} from "../composables/useScroll";
import { faqLd, useJsonLd } from "../composables/seo";
import { homeFaqs } from "../data/faqs";
import { storeOpen } from "../data/site";
import { tests } from "../data/workshop";

const track = ref<HTMLElement>();
const video = ref<HTMLVideoElement>();
const progress = useScroll(track, { mode: "pin", still: 0 });
const still = prefersReducedMotion();
// Primero baja la cámara y luego se abre la mesa.
const down = computed(() => span(progress.value, 0, 0.32));
const opening = computed(() => span(progress.value, 0.22, 0.86));
const caption = computed(() => span(progress.value, 0.84, 0.96));
// Solo en el móvil, mientras se abre: debajo de la foto hay sitio.
const lids = computed(
  () =>
    span(progress.value, 0.28, 0.36) * (1 - span(progress.value, 0.76, 0.83)),
);

const testing = tests.some(({ state }) => state !== "pendiente");

const team = ref<HTMLElement>();
const drift = useScroll(team, { mode: "view" });

let frame = 0;
let source = "";
function scrub() {
  const media = video.value;
  if (media?.duration && !media.seeking) {
    const time = opening.value * (media.duration - 0.04);
    if (Math.abs(media.currentTime - time) > 0.01) media.currentTime = time;
  }
  frame = requestAnimationFrame(scrub);
}
onMounted(async () => {
  if (still) return;
  // Entero en memoria: retroceder es tan fluido como avanzar.
  try {
    const response = await fetch("/video/hero-transformacion.mp4");
    if (!response.ok) return;
    source = URL.createObjectURL(await response.blob());
    if (video.value) video.value.src = source;
    scrub();
  } catch {
    // Sin vídeo se queda la foto de la mesa puesta.
  }
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  if (source) URL.revokeObjectURL(source);
});
useJsonLd(() => faqLd(homeFaqs));
</script>

<template>
  <section
    ref="track"
    class="hero"
    :class="{ still }"
    :style="{ '--down': down, '--caption': caption, '--lids': lids }"
  >
    <div class="stage">
      <div class="photo">
        <img
          v-if="still"
          src="/images/hero-transformacion-final.jpg"
          alt="Classic abierta, con una partida en el hueco"
          width="1280"
          height="720"
        />
        <video
          v-else
          ref="video"
          poster="/images/hero-transformacion-inicio.jpg"
          muted
          playsinline
          preload="none"
          aria-label="La mesa Classic pasa de comedor a mesa de juego"
        ></video>
      </div>
      <div class="wrap words">
        <h1>La mesa del comedor también juega</h1>
        <div class="pitch">
          <p class="lead">
            Quitas las tapas y debajo está la partida, tal como la dejaste. La
            hacemos en abedul, en nuestro taller de Alicante.
          </p>
          <div class="row">
            <Btn to="/mesas">Ver las mesas</Btn>
            <Btn to="/#cabe" variant="quiet">¿Cabe en mi casa?</Btn>
          </div>
          <p class="price">
            Classic, 160 × 100 cm, <b class="num">890 €</b> con IVA
            <span v-if="!storeOpen"
              >Aún no se vende.
              <RouterLink class="link" to="/#avisame"
                >Avísame cuando salga</RouterLink
              ></span
            >
          </p>
        </div>
      </div>
      <p class="lids" aria-hidden="true">Fuera las tapas.</p>
      <p class="after">Y mañana seguís por donde ibais.</p>
    </div>
  </section>

  <SaturdayScene />

  <section class="section on-felt mesas">
    <JointEdge from="#241b14" />
    <div class="wrap">
      <div class="head split">
        <h2>Cinco mesas. Roba una carta</h2>
        <p class="lead">
          Todas en madera natural. Cuatro llevan carril para enganchar piezas.
          Cambia para cuántos son y cuánto sitio piden.
        </p>
      </div>
      <CardHand />
      <div class="row next">
        <Btn v-if="!storeOpen" to="/#avisame">Avísame cuando salga</Btn>
        <RouterLink class="link" to="/mesas"
          >Ayúdame a elegir y comparar</RouterLink
        >
      </div>
    </div>
  </section>

  <section id="cabe" class="section on-plan">
    <div class="wrap">
      <div class="head split">
        <h2>Coge el metro. ¿Cabe?</h2>
        <p class="lead">
          Pon las medidas de tu habitación y mueve la mesa. Te decimos si se
          pueden sacar las sillas y si tu juego entra en el hueco.
        </p>
      </div>
      <FitPlanner />
      <p class="more">
        <RouterLink class="link" to="/cabe-en-casa"
          >Cómo medirlo bien, con cinta de pintor</RouterLink
        >
      </p>
    </div>
  </section>

  <section class="rail on-carbon">
    <div class="wrap head split">
      <h2>El canto también trabaja</h2>
      <p class="lead">
        La mesa lleva una ranura en el borde. Ahí se engancha lo que te estorba
        en el tapete. Mueve las piezas.
      </p>
    </div>
    <RailPlay />
    <div class="wrap">
      <RouterLink class="link" to="/accesorios"
        >Ver todos los accesorios</RouterLink
      >
    </div>
  </section>

  <section ref="team" class="section on-brown team" :style="{ '--d': drift }">
    <div class="wrap duo">
      <div class="stack sticky">
        <h2>Somos dos hermanos con un taller</h2>
        <p class="lead">
          Álex corta, lija y monta. Jordi lleva la web, las cuentas y contesta a
          los correos. Los dos jugamos.
        </p>
        <p>
          Estamos en Benilloba, un pueblo de Alicante. Empezamos porque nos
          cansamos de recoger la partida para poner la mesa.
        </p>
        <Btn to="/el-taller" variant="quiet">Entrar al taller</Btn>
      </div>
      <div class="photos">
        <PhotoSlot id="alex-y-jordi" ratio="4 / 5" class="big" />
        <PhotoSlot id="canto-abedul" ratio="1" class="small-photo" />
      </div>
    </div>
  </section>

  <section class="section on-wood">
    <JointEdge from="var(--brown)" />
    <div class="wrap">
      <div class="head split">
        <h2>Antes de vendértela, intentamos romperla</h2>
        <p class="lead">
          Son nueve pruebas por modelo.
          {{ testing ? "Estamos en ello." : "Aún no hemos empezado." }} Aquí
          verás el resultado de cada una, también si sale mal.
        </p>
      </div>
      <TestSheet :only="4" />
      <p class="more">
        <RouterLink class="link" to="/el-taller#pruebas"
          >Ver las nueve pruebas</RouterLink
        >
      </p>
    </div>
  </section>

  <section class="section on-felt scores" style="--felt: var(--steel-deep)">
    <JointEdge from="#c89c69" />
    <div class="wrap"><ProofBlock /></div>
  </section>

  <section class="section on-brown">
    <div class="wrap duo">
      <div class="stack sticky">
        <h2>Lo que nos preguntan</h2>
        <RouterLink class="link" to="/ayuda">Ir a la ayuda</RouterLink>
        <RouterLink class="link" to="/contacto">Preguntar otra cosa</RouterLink>
      </div>
      <FaqList :items="homeFaqs" />
    </div>
  </section>

  <CloseBand
    id="avisame"
    title="Guárdate un sitio en la mesa"
    text="Te escribimos una vez, cuando se pueda comprar. Decirnos cuál te gusta nos ayuda a decidir qué fabricar primero."
    from="var(--brown)"
  />
</template>

<style scoped>
.hero {
  height: 330svh;
  margin-top: calc(-1 * var(--header));
}
.stage {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  background: #1a1613;
}
.photo {
  --h: max(100vw * 9 / 16, 74svh);
  position: absolute;
  left: 50%;
  top: 0;
  width: calc(var(--h) * 16 / 9);
  height: var(--h);
  /* De asomar por abajo a quedar centrada */
  translate: -50%
    calc(
      (100svh - var(--h) * 0.72) * (1 - var(--down)) +
        (100svh - var(--h) + var(--header)) / 2 * var(--down)
    );
  mask: linear-gradient(
    transparent,
    #000 calc(30% - var(--down) * 22%),
    #000 90%,
    rgb(0 0 0 / 0.72)
  );
  & :is(video, img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.words {
  position: relative;
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 1.5rem 3rem;
  align-items: end;
  padding-top: calc(var(--header) + clamp(1.2rem, 5.2vh, 4rem));
  opacity: calc(1 - var(--down) * 1.6);
  transform: translateY(calc(var(--down) * -90px));
  visibility: v-bind("down > 0.62 ? 'hidden' : 'visible'");
}
h1 {
  animation: carve 1100ms var(--ease) both;
}
@keyframes carve {
  from {
    clip-path: inset(0 100% -10% 0);
  }
  to {
    clip-path: inset(0 -2% -10% 0);
  }
}
.pitch {
  display: grid;
  gap: 1.1rem;
  & .lead {
    color: var(--parch);
  }
}
.price {
  color: var(--parch);
  & b {
    font-size: 1.3rem;
  }
  & span {
    display: block;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
}
.after {
  position: absolute;
  inset: auto 0 clamp(1.5rem, 6vh, 4rem);
  max-width: none;
  color: #fff6e8;
  font-family: var(--display);
  font-size: clamp(2rem, 4.6vw, 3.8rem);
  font-weight: 700;
  line-height: 1;
  text-align: center;
  text-shadow: 0 3px 18px rgb(0 0 0 / 0.85);
  opacity: var(--caption);
  transform: translateY(calc((1 - var(--caption)) * 30px));
}
.lids {
  display: none;
}
.still {
  height: auto;
  & .photo {
    translate: -50% calc(100svh - var(--h) * 0.72);
  }
  & .after {
    display: none;
  }
}
.split {
  grid-template-columns: 7fr 5fr;
  align-items: end;
  gap: 1rem 3rem;
}
.mesas {
  overflow: clip;
}
.next {
  gap: 1rem 2rem;
}
.rail {
  padding-block: var(--section);
  & .head {
    margin-bottom: 2.5rem;
  }
}
.photos {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
}
.big {
  grid-area: 1/1/2/6;
  transform: translateY(calc((1 - var(--d)) * 90px));
}
.small-photo {
  grid-area: 1/4/2/7;
  align-self: end;
  margin-bottom: -3.5rem;
  box-shadow: 0 0 0 10px var(--brown);
  transform: translateY(calc((1 - var(--d)) * 210px));
}
.team {
  overflow: clip;
  padding-bottom: calc(var(--section) + 3.5rem);
}
.scores {
  overflow: clip;
}
.more {
  margin-top: 1.5rem;
}
@media (width <= 900px) {
  .words {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding-top: calc(var(--header) + 1.4rem);
  }
  .photo {
    /* Tamaño fijo: si crece, los bordes de la mesa se salen y no se ve abrirse */
    --h: 48svh;
    --end: calc(var(--header) + 7svh);
    translate: -50%
      calc(
        max(100svh - var(--h) * 0.72, var(--header) + 31rem) *
          (1 - var(--down)) + var(--end) * var(--down)
      );
  }
  .lids,
  .after {
    display: block;
    position: absolute;
    inset: calc(var(--header) + 59svh) var(--gutter) auto;
    color: #fff6e8;
    font-family: var(--display);
    font-size: clamp(2.8rem, 14vw, 4.8rem);
    font-weight: 700;
    line-height: 0.95;
    text-align: left;
  }
  .lids {
    opacity: var(--lids);
    transform: translateY(calc((1 - var(--lids)) * 24px));
  }
  .still .lids {
    display: none;
  }
  .photos {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
  .big,
  .small-photo {
    grid-area: auto;
    margin: 0;
    box-shadow: none;
    transform: none;
  }
  .split {
    grid-template-columns: 1fr;
  }
  h1 {
    font-size: clamp(2.7rem, 12.6vw, 4.6rem);
  }
}
</style>
