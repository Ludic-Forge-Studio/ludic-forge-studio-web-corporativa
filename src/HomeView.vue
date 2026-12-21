<!--
  THESIS: una forja donde nacen las próximas aventuras. La home no es un escaparate
  de muebles claros: es un taller oscuro y cálido donde la mesa se enseña haciendo
  su trabajo (comedor → partida). Rechaza el hero editorial crema + serif.
  OWN-WORLD: carbón y marrón con grano; titulares condensados y contundentes;
  placas de hierro biseladas; ámbar = hierro al rojo (acción); tapete verde solo
  donde se juega; caras de dado como marca de sección (1→6); pergamino con curvas
  de nivel para la sección de "medir el sitio".
  STORY: entiendo qué es Classic → veo cómo se transforma → veo qué más sale del
  taller → compruebo si cabe en casa → preparo mi consulta.
  FIRST VIEWPORT: vídeo a sangre ligado al scroll (la mesa se abre al bajar);
  titular enorme abajo a la izquierda; acción
  principal ámbar debajo; ficha de forja con 4 datos reales a pie de hero.
  FORM: dirección fijada por el brief del cliente (sin tirada de conceptos).
-->
<script setup lang="ts">
import {
  ArrowRight,
  DoorOpen,
  Layers,
  Ruler,
  Swords,
  Hammer,
} from "lucide-vue-next";
import { onMounted, onUnmounted, ref } from "vue";
import { catalogRepository, imagery, type ProductCategory } from "./catalog";
import FaqList from "./FaqList.vue";
import TableStory from "./TableStory.vue";
import DieFace from "./forge/DieFace.vue";

/* Hero: el scroll mueve el vídeo de la transformación adelante y atrás. */
const heroVideo = "/video/hero-transformacion.mp4";
const track = ref<HTMLElement>();
const stage = ref<HTMLElement>();
const video = ref<HTMLVideoElement>();
let frame = 0;
let shown = 0;
let blobUrl = "";
let observer: IntersectionObserver | undefined;

function targetProgress() {
  const box = track.value?.getBoundingClientRect();
  const pinned = stage.value?.offsetHeight ?? 0;
  if (!box || box.height <= pinned) return 0;
  const top = stage.value ? parseFloat(getComputedStyle(stage.value).top) : 0;
  return Math.min(1, Math.max(0, (top - box.top) / (box.height - pinned)));
}

function tick() {
  const target = targetProgress();
  // Suavizado: el vídeo persigue al scroll en vez de saltar.
  shown += (target - shown) * 0.22;
  if (Math.abs(target - shown) < 0.0005) shown = target;
  track.value?.style.setProperty("--p", shown.toFixed(4));
  // Con la mesa ya abierta el texto se aparta: que no se pueda pulsar a ciegas.
  track.value?.classList.toggle("is-open", shown > 0.42);
  const media = video.value;
  if (media && media.readyState >= 1 && media.duration && !media.seeking) {
    const time = shown * (media.duration - 0.04);
    if (Math.abs(media.currentTime - time) > 0.008) media.currentTime = time;
  }
  frame = requestAnimationFrame(tick);
}

function start() {
  if (!frame) frame = requestAnimationFrame(tick);
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}

onMounted(async () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  observer = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? start() : stop(),
  );
  if (track.value) observer.observe(track.value);
  // Todo el vídeo en memoria: así retroceder es tan fluido como avanzar.
  try {
    const response = await fetch(heroVideo);
    if (!response.ok) throw new Error(String(response.status));
    blobUrl = URL.createObjectURL(await response.blob());
    if (video.value) video.value.src = blobUrl;
  } catch {
    if (video.value) video.value.src = heroVideo;
  }
});
onUnmounted(() => {
  stop();
  observer?.disconnect();
  if (blobUrl) URL.revokeObjectURL(blobUrl);
});

const heroSpecs = [
  ["Formato", "160 × 100 cm"],
  ["Jugadores", "De 4 a 6"],
  ["Tablero", "Tapas desmontables"],
  ["Partida", "Foso rebajado"],
];

const lines: {
  category: ProductCategory;
  title: string;
  text: string;
  featured: string;
}[] = [
  {
    category: "mesas",
    title: "Mesas de juego",
    text: "Comedor de día, campo de batalla de noche.",
    featured: "classic",
  },
  {
    category: "accesorios",
    title: "Accesorios",
    text: "Piezas que se acoplan al borde y liberan el tablero.",
    featured: "bandeja-de-dados",
  },
  {
    category: "mobiliario",
    title: "Mobiliario",
    text: "Para guardar juegos y materiales de partida.",
    featured: "estanterias",
  },
];
const forged = lines.map((line) => {
  const products = catalogRepository.list(line.category);
  return {
    ...line,
    products,
    image: (
      products.find((product) => product.slug === line.featured) ?? products[0]
    )?.image,
  };
});

const route = [
  {
    icon: Ruler,
    title: "Mide el hueco",
    text: "Con las sillas retiradas, que es como vas a jugar.",
  },
  {
    icon: DoorOpen,
    title: "Revisa el paso",
    text: "Puertas, pasillos y giros hasta el comedor.",
  },
  {
    icon: Layers,
    title: "Busca sitio a las tapas",
    text: "Cuando juegas, el tablero tiene que ir a algún lado.",
  },
  {
    icon: Swords,
    title: "Piensa en tus partidas",
    text: "Qué sueles dejar montado entre una sesión y la siguiente.",
  },
];

const workshop = [
  {
    title: "Diseño y prototipo",
    text: "Partimos del tablero, la altura de uso y la geometría del foso. El prototipo dirá dónde apoyan las manos y qué cabe bajo las tapas.",
  },
  {
    title: "Montaje y mantenimiento",
    text: "Patas desmontables y uniones accesibles, para que el montaje se explique con claridad y el mueble pida lo mínimo.",
  },
  {
    title: "Validación",
    text: "Estabilidad, ajuste de tapas, acabados y protección en el transporte se prueban antes del lanzamiento.",
  },
];
</script>

<template>
  <!-- 1 · Hero: escena fija mientras el scroll abre la mesa -->
  <section ref="track" class="home-hero">
    <div ref="stage" class="hero-stage">
      <video
        ref="video"
        class="hero-media"
        muted
        playsinline
        preload="auto"
        poster="/images/hero-transformacion-inicio.jpg"
        width="1280"
        height="720"
        role="img"
        aria-label="Animación conceptual: una mesa de comedor de madera se abre y deja a la vista una superficie de juego"
      ></video>
      <img
        class="hero-still"
        src="/images/hero-transformacion-final.jpg"
        alt="Render de la mesa abierta con la superficie de juego a la vista"
        width="1280"
        height="720"
      />
      <div class="hero-body lf-wrap">
        <p class="lf-kicker hero-kicker">
          <Hammer :size="18" aria-hidden="true" />Classic · En fase de prototipo
        </p>
        <h1 class="hero-title">
          <span>La cena acaba.</span>
          <span class="hot">La partida sigue.</span>
        </h1>
        <p class="hero-lead">
          Una mesa de comedor convertible para hogares que comparten mesa y
          afición.
        </p>
        <div class="hero-actions">
          <RouterLink class="lf-btn" :to="{ hash: '#transformacion' }"
            >Ver cómo se transforma <ArrowRight :size="18" aria-hidden="true"
          /></RouterLink>
          <RouterLink class="lf-btn lf-btn--iron" to="/mesas/classic"
            >Explorar Classic</RouterLink
          >
        </div>
      </div>
      <p class="hero-cue" aria-hidden="true">
        <span>Baja para abrir la mesa</span>
      </p>
      <div class="hero-specs">
        <span class="hero-progress" aria-hidden="true"></span>
        <dl class="lf-wrap">
          <div v-for="[label, value] in heroSpecs" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <p class="hero-credit">Animación conceptual</p>
      </div>
    </div>
  </section>

  <!-- 2 · Transformación -->
  <TableStory />

  <!-- 3 · Lo que sale de la forja -->
  <section class="lf-wrap lf-section forged">
    <header class="forged-head">
      <div>
        <p class="lf-kicker"><DieFace :value="3" />Del taller</p>
        <h2>Lo que sale<br />de la forja.</h2>
      </div>
      <p>
        Mesas, accesorios y mobiliario pensados como un mismo sistema. Todo está
        en fase de propuesta: cada ficha cuenta qué sabemos y qué falta por
        probar.
      </p>
    </header>
    <div class="forged-grid">
      <RouterLink
        v-for="line in forged"
        :key="line.category"
        class="plate"
        :class="'plate--' + line.category"
        :to="'/' + line.category"
      >
        <img
          v-if="line.image"
          :src="line.image.src"
          :alt="line.image.alt"
          loading="lazy"
          width="640"
          height="640"
        />
        <div class="plate-body">
          <span class="plate-count"
            >{{ line.products.length }}
            {{ line.products.length === 1 ? "propuesta" : "propuestas" }}</span
          >
          <h3>{{ line.title }}</h3>
          <p>{{ line.text }}</p>
          <ul aria-label="Modelos">
            <li
              v-for="product in line.products.slice(0, 4)"
              :key="product.slug"
            >
              {{ product.name }}
            </li>
          </ul>
          <span class="plate-go"
            >Ver {{ line.title.toLowerCase() }}
            <ArrowRight :size="18" aria-hidden="true"
          /></span>
        </div>
      </RouterLink>
    </div>
  </section>

  <!-- 4 · ¿Tiene sitio? Mapa de pergamino -->
  <section class="lf-parchment fit">
    <div class="lf-wrap lf-section fit-grid">
      <div class="fit-copy">
        <p class="lf-kicker"><DieFace :value="4" />Antes de elegir</p>
        <h2>¿Tiene sitio en tu comedor?</h2>
        <p class="lf-lead">
          Cuatro paradas antes de pedir nada. Si las tienes claras, la consulta
          irá mucho más rápida.
        </p>
        <ol class="fit-route">
          <li v-for="(stop, index) in route" :key="stop.title">
            <span class="fit-stop" aria-hidden="true"
              ><component :is="stop.icon" :size="20" :stroke-width="1.8"
            /></span>
            <div>
              <h3>
                <span class="visually-hidden">Paso {{ index + 1 }}: </span
                >{{ stop.title }}
              </h3>
              <p>{{ stop.text }}</p>
            </div>
          </li>
        </ol>
        <p class="fit-note">
          Classic será el primer concepto que probaremos. Las medidas, los
          materiales y la altura útil bajo las tapas siguen en estudio.
        </p>
        <div class="fit-actions">
          <RouterLink class="lf-btn lf-btn--clay" to="/mesas/classic"
            >Ver la ficha de Classic <ArrowRight :size="18" aria-hidden="true"
          /></RouterLink>
          <RouterLink class="lf-link" to="/comparar"
            >Comparar formatos</RouterLink
          >
          <RouterLink class="lf-link" to="/plan-de-fabricacion"
            >Qué fabricaremos primero</RouterLink
          >
        </div>
      </div>
      <figure class="fit-figure">
        <img
          :src="imagery.comedor"
          alt="Render de Classic cerrada junto a las sillas del comedor"
          width="412"
          height="412"
          loading="lazy"
        />
        <figcaption>
          <span>160 × 100 cm</span>Classic cerrada · Render conceptual
        </figcaption>
      </figure>
    </div>
  </section>

  <!-- 5 · Accesorios -->
  <section class="lf-wrap lf-section extras">
    <figure class="extras-figure">
      <img
        :src="imagery.modular"
        alt="Render de un portacartas y un posavasos acoplados al borde"
        width="412"
        height="412"
        loading="lazy"
      />
    </figure>
    <div class="extras-copy">
      <p class="lf-kicker"><DieFace :value="5" />Accesorios en estudio</p>
      <h2>Más espacio para el tablero.</h2>
      <p class="lf-lead">
        Estamos explorando cómo llevar vasos, cartas y fichas al borde para
        dejar libre la zona de juego. El anclaje y la compatibilidad se
        comprobarán con el prototipo.
      </p>
      <RouterLink class="lf-link" to="/accesorios"
        >Explorar los conceptos <ArrowRight :size="18" aria-hidden="true"
      /></RouterLink>
    </div>
  </section>

  <!-- Taller -->
  <section class="shop">
    <div class="lf-wrap lf-section shop-grid">
      <div class="shop-head">
        <p class="lf-kicker">
          <Hammer :size="18" aria-hidden="true" />El taller
        </p>
        <h2>Hecho a mano.<br />Probado jugando.</h2>
        <RouterLink class="lf-link" to="/fabricacion"
          >Cómo fabricamos <ArrowRight :size="18" aria-hidden="true"
        /></RouterLink>
      </div>
      <img
        class="shop-img"
        :src="imagery.taller"
        alt="Manos comparando muestras de madera en un banco de trabajo"
        width="412"
        height="412"
        loading="lazy"
      />
      <ol class="shop-steps">
        <li v-for="step in workshop" :key="step.title">
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- 6 · Preguntas -->
  <section class="lf-wrap lf-section faq">
    <div class="faq-head">
      <p class="lf-kicker"><DieFace :value="6" />Antes del prototipo</p>
      <h2>Preguntas frecuentes.</h2>
      <RouterLink class="lf-link" to="/preguntas-frecuentes"
        >Ver todas</RouterLink
      >
    </div>
    <FaqList />
  </section>

  <!-- Cierre: la consulta sobre el tapete -->
  <section class="lf-wrap close">
    <div class="close-table">
      <div class="close-felt">
        <p class="lf-kicker close-kicker">Classic</p>
        <h2>Prepara tu consulta.</h2>
        <p>
          Anota el espacio que tienes y el tipo de partidas que quieres poder
          dejar montadas. Puedes descargar el borrador y conservarlo.
        </p>
        <RouterLink
          class="lf-btn"
          :to="{ path: '/contacto', query: { modelo: 'classic' } }"
          >Preparar una consulta sobre Classic
          <ArrowRight :size="18" aria-hidden="true"
        /></RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* ───────── Hero ───────── */
/* La sección es la pista de scroll; .hero-stage queda fija a pantalla completa
   (100svh menos el header) mientras --p va de 0 a 1. */
.home-hero {
  --p: 0;
  --scrub: 130svh;
  position: relative;
  height: calc(100svh - var(--header) + var(--scrub));
}
.hero-stage {
  position: sticky;
  top: var(--header);
  isolation: isolate;
  display: grid;
  grid-template-rows: 1fr auto;
  height: calc(100svh - var(--header));
  min-height: 560px;
  overflow: hidden;
  background: var(--lf-carbon);
  &::after {
    /* Sombra de taller para leer el titular; se retira con el texto */
    opacity: clamp(0.25, calc(1 - var(--p) * 1.6), 1);
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      linear-gradient(0deg, rgb(25 23 21 / 0.92) 0%, rgb(25 23 21 / 0) 55%),
      linear-gradient(90deg, rgb(25 23 21 / 0.8) 0%, rgb(25 23 21 / 0) 62%);
  }
}
.hero-media,
.hero-still {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
  background: var(--lf-carbon);
}
.hero-still {
  display: none;
}
.is-open .hero-body {
  visibility: hidden;
  transition: visibility 0s 150ms;
}
.hero-body {
  /* El texto cede la escena a la mesa a medida que se abre */
  opacity: clamp(0, calc(1 - (var(--p) - 0.08) * 3), 1);
  transform: translateY(calc(var(--p) * -2.5rem));
  align-self: end;
  padding-block: clamp(2rem, 6vw, 5rem) clamp(1.6rem, 3.5vw, 2.6rem);
}
.hero-kicker {
  color: var(--lf-wood-hi);
}
.hero-title {
  font-size: var(--lf-fs-hero);
  font-weight: 900;
  line-height: 0.86;
  & span {
    display: block;
  }
  & .hot {
    color: var(--lf-amber-hot);
  }
}
.hero-lead {
  margin-top: 1.3rem;
  max-width: 36ch;
  font-size: var(--lf-fs-lead);
  line-height: 1.5;
  color: var(--lf-parchment);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.9rem;
}
.hero-cue {
  position: absolute;
  right: var(--lf-gutter);
  bottom: 7.5rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.74rem;
  font-weight: 650;
  font-stretch: 115%;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lf-parchment);
  opacity: calc(1 - var(--p) * 8);
  &::after {
    content: "";
    width: 1px;
    height: 2.4rem;
    background: linear-gradient(var(--lf-amber), transparent);
    animation: cue 1.8s var(--lf-ease-out) infinite;
    transform-origin: top;
  }
}
@keyframes cue {
  from {
    transform: scaleY(0);
  }
  60% {
    transform: scaleY(1);
  }
  to {
    transform: scaleY(1);
    opacity: 0;
  }
}
.hero-specs {
  position: relative;
  background: rgb(25 23 21 / 0.88);
  border-top: 1px solid var(--lf-iron);
  & dl {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    margin-block: 0;
  }
  & div {
    padding: 1.05rem 1.2rem 1.15rem;
    border-left: 1px solid var(--lf-iron);
    &:first-child {
      border-left: 0;
      padding-left: 0;
    }
  }
  & dt {
    font-size: 0.72rem;
    font-weight: 650;
    font-stretch: 115%;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--lf-text-soft);
  }
  & dd {
    margin: 0.25rem 0 0;
    font-family: var(--lf-display);
    font-size: clamp(1.1rem, 2vw, 1.7rem);
    font-weight: 750;
    text-transform: uppercase;
    line-height: 1;
    color: var(--lf-parchment);
  }
}
/* Barra de avance: la mesa "se calienta" de comedor a partida */
.hero-progress {
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--lf-amber);
  transform: scaleX(var(--p));
  transform-origin: left;
}
.hero-credit {
  position: absolute;
  right: var(--lf-gutter);
  top: -2.4rem;
  font-size: 0.75rem;
  color: var(--lf-text-soft);
  padding: 0.2rem 0.5rem;
  background: rgb(25 23 21 / 0.7);
  border-radius: 2px;
}
@media (width <= 700px) and (height <= 720px) {
  .hero-lead {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .home-hero {
    --scrub: 0px;
  }
  .hero-media,
  .hero-cue,
  .hero-progress {
    display: none;
  }
  .hero-still {
    display: block;
  }
}

@keyframes forge-rise {
  from {
    opacity: 0;
    transform: translateY(0.35em);
    filter: blur(6px);
  }
}
@keyframes heat {
  from {
    color: var(--lf-parchment);
    text-shadow: none;
  }
  60% {
    color: #ffb468;
    text-shadow: 0 0.04em 0.4em rgb(211 149 82 / 0.45);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .hero-title span {
    animation: forge-rise 900ms var(--lf-ease-out) both;
  }
  .hero-title .hot {
    animation:
      forge-rise 900ms var(--lf-ease-out) 140ms both,
      heat 1600ms ease-out 400ms both;
  }
  .hero-lead,
  .hero-actions {
    animation: forge-rise 900ms var(--lf-ease-out) 320ms both;
  }
}

/* ───────── Lo que sale de la forja ───────── */
.forged-head {
  display: grid;
  grid-template-columns: 1fr minmax(0, 40ch);
  align-items: end;
  gap: 2rem 4rem;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}
.forged-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  grid-template-rows: auto auto;
  gap: 1.25rem;
}
.plate {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
  background: var(--lf-brown) var(--lf-grain);
  border-radius: 6px;
  overflow: hidden;
  box-shadow:
    inset 0 0 0 1px var(--lf-iron),
    var(--lf-shadow-plate);
  transition:
    box-shadow var(--lf-fast),
    transform var(--lf-fast);
  & img {
    height: 100%;
    min-height: 220px;
    aspect-ratio: auto;
    transition: transform var(--lf-slow);
  }
  &:hover {
    transform: translateY(-3px);
    box-shadow:
      inset 0 0 0 1px var(--lf-amber),
      var(--lf-shadow-lift);
    & img {
      transform: scale(1.03);
    }
    & .plate-go {
      color: var(--lf-amber-hot);
      & svg {
        transform: translateX(4px);
      }
    }
  }
}
.plate--mesas {
  grid-row: span 2;
  grid-template-columns: 1fr;
  grid-template-rows: minmax(300px, 1fr) auto;
}
.plate-body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: clamp(1.4rem, 2.4vw, 2rem);
  & h3 {
    font-size: clamp(1.9rem, 3vw, 2.6rem);
  }
  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0.4rem 0 0;
    padding: 0;
    list-style: none;
  }
  & li {
    padding: 0.2rem 0.55rem;
    border-radius: 2px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--lf-wood-hi);
    background: rgb(0 0 0 / 0.25);
    box-shadow: inset 0 0 0 1px var(--lf-iron-hi);
  }
}
.plate-count {
  font-size: 0.72rem;
  font-weight: 650;
  font-stretch: 115%;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lf-wood);
}
.plate-go {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 1rem;
  font-weight: 700;
  font-stretch: 112%;
  font-size: 0.85rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: color var(--lf-fast);
  & svg {
    transition: transform var(--lf-fast);
  }
}

/* ───────── ¿Tiene sitio? ───────── */
.fit {
  border-block: 1px solid #b9a98f;
}
.fit-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: center;
}
.fit-copy .lf-lead {
  margin-top: 1.4rem;
}
.fit-route {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.8rem 2rem;
  margin: 2.4rem 0 0;
  padding: 0;
  list-style: none;
  & li {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.9rem;
    align-items: start;
  }
  & h3 {
    font-size: 1.45rem;
    margin-top: 0.2rem;
  }
  & p {
    margin-top: 0.3rem;
    font-size: 0.97rem;
  }
}
.fit-stop {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: var(--lf-parchment);
  background: var(--lf-clay);
  box-shadow:
    0 0 0 4px var(--lf-parchment),
    0 0 0 5px #b9a98f;
}
.fit-note {
  margin-top: 2rem;
  padding-top: 1.2rem;
  border-top: 1px dashed #b9a98f;
  font-size: 0.95rem;
  max-width: 56ch;
}
.fit-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem 1.6rem;
  margin-top: 1.8rem;
}
.fit-figure {
  position: relative;
  & img {
    aspect-ratio: 4 / 5;
    border-radius: 4px;
    box-shadow:
      0 0 0 1px #b9a98f,
      0 30px 50px -30px rgb(48 39 32 / 0.7);
  }
  & figcaption {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin-top: 0.9rem;
    font-size: var(--lf-fs-small);
    color: var(--lf-text-ink-soft);
  }
  & figcaption span {
    padding: 0.15rem 0.5rem;
    border: 1px dashed var(--lf-earth);
    border-radius: 2px;
    font-weight: 700;
    color: var(--lf-text-ink);
  }
}

/* ───────── Accesorios ───────── */
.extras {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: center;
}
.extras-figure img {
  aspect-ratio: 1;
  max-height: 560px;
  border-radius: 4px;
  box-shadow:
    0 0 0 1px var(--lf-iron),
    var(--lf-shadow-lift);
}
.extras-copy .lf-lead {
  margin-block: 1.4rem 1.2rem;
}

/* ───────── Taller ───────── */
.shop {
  background: var(--lf-carbon-2) var(--lf-grain);
  border-block: 1px solid var(--lf-iron);
}
.shop-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  grid-template-areas:
    "head img"
    "steps steps";
  gap: clamp(2rem, 5vw, 4rem) clamp(2.5rem, 6vw, 6rem);
  align-items: end;
}
.shop-head {
  grid-area: head;
  & h2 {
    margin-bottom: 1.4rem;
  }
}
.shop-img {
  grid-area: img;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  box-shadow: 0 0 0 1px var(--lf-iron);
}
.shop-steps {
  grid-area: steps;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
  border-top: 1px solid var(--lf-iron-hi);
  & li {
    padding: 1.6rem 1.6rem 0 0;
    counter-increment: step;
    & + li {
      padding-left: 1.6rem;
      border-left: 1px solid var(--lf-iron);
    }
  }
  & h3 {
    font-size: 1.5rem;
    color: var(--lf-wood-hi);
    &::before {
      content: counter(step) " · ";
      color: var(--lf-amber);
    }
  }
  & p {
    margin-top: 0.6rem;
    font-size: 0.97rem;
  }
}

/* ───────── FAQ ───────── */
.faq {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}
.faq-head {
  position: sticky;
  top: calc(var(--header) + 2rem);
  & h2 {
    margin-bottom: 1.2rem;
  }
}
/* ───────── Cierre sobre el tapete ───────── */
.close {
  padding-bottom: var(--lf-section);
}
.close-table {
  padding: clamp(12px, 1.8vw, 22px);
  border-radius: 10px;
  background: var(--lf-earth) var(--lf-grain);
  box-shadow:
    inset 0 1px 0 rgb(255 236 210 / 0.2),
    inset 0 -3px 0 rgb(0 0 0 / 0.3),
    0 50px 80px -45px rgb(0 0 0 / 0.95);
}
.close-felt {
  display: grid;
  justify-items: center;
  text-align: center;
  padding: clamp(3rem, 8vw, 6.5rem) clamp(1.2rem, 4vw, 3rem);
  border-radius: 4px;
  background:
    radial-gradient(
      ellipse at 50% 35%,
      rgb(255 236 200 / 0.12),
      transparent 65%
    ),
    var(--lf-felt) var(--lf-forest);
  box-shadow: inset 0 6px 20px rgb(0 0 0 / 0.45);
  & h2 {
    font-size: clamp(2.8rem, 6vw, 5rem);
  }
  & p:not(.lf-kicker) {
    margin: 1.2rem 0 2.2rem;
    max-width: 50ch;
    font-size: var(--lf-fs-lead);
    line-height: 1.5;
    color: #e2e6da;
  }
}
.close-kicker {
  color: #d6e0cf;
  margin-bottom: 1rem;
}

/* ───────── Responsive ───────── */
@media (width <= 980px) {
  .forged-head,
  .fit-grid,
  .extras,
  .faq {
    grid-template-columns: 1fr;
  }
  .forged-grid {
    grid-template-columns: 1fr;
  }
  .plate--mesas {
    grid-row: auto;
  }
  .faq-head {
    position: static;
  }
  .fit-figure {
    order: -1;
    & img {
      aspect-ratio: 16 / 10;
    }
  }
  .shop-grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      "head"
      "img"
      "steps";
  }
  .shop-steps {
    grid-template-columns: 1fr;
    & li,
    & li + li {
      padding: 1.4rem 0;
      border-left: 0;
      border-bottom: 1px solid var(--lf-iron);
    }
  }
}
@media (width <= 700px) {
  .home-hero {
    --scrub: 110svh;
  }
  .hero-stage::after {
    background: linear-gradient(
      0deg,
      rgb(25 23 21 / 0.95) 0%,
      rgb(25 23 21 / 0.7) 45%,
      rgb(25 23 21 / 0) 75%
    );
  }
  .hero-media,
  .hero-still {
    object-position: center 30%;
  }
  .hero-specs {
    & div,
    & div:first-child {
      padding: 0.75rem 0.5rem 0.8rem;
    }
    & div:first-child {
      padding-left: 0;
    }
    & dt {
      font-size: 0.6rem;
      letter-spacing: 0.08em;
    }
    & dd {
      font-size: 0.95rem;
    }
  }
  .hero-cue {
    display: none;
  }
  .hero-credit {
    top: auto;
    bottom: calc(100% + 0.6rem);
  }
  .plate {
    grid-template-columns: 1fr;
    & img {
      aspect-ratio: 16 / 10;
      min-height: 0;
    }
  }
  .plate--mesas {
    grid-template-rows: auto auto;
  }
  .fit-route {
    grid-template-columns: 1fr;
  }
  .fit-actions .lf-btn,
  .close-felt .lf-btn {
    width: 100%;
  }
}
</style>
