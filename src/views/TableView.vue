<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Btn from "../components/LidButton.vue";
import BuyFacts from "../components/BuyFacts.vue";
import FaqList from "../components/FaqList.vue";
import FitPlanner from "../components/FitPlanner.vue";
import JointEdge from "../components/JointEdge.vue";
import LidReveal from "../components/LidReveal.vue";
import MatPicker from "../components/MatPicker.vue";
import NotifyForm from "../components/NotifyForm.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import PieceTile from "../components/PieceTile.vue";
import ProofBlock from "../components/ProofBlock.vue";
import ShotImg from "../components/ShotImg.vue";
import Table3D from "../components/Table3DAsync";
import VideoSlot from "../components/VideoSlot.vue";
import { span, useScroll } from "../composables/useScroll";
import { breadcrumbLd, faqLd, productLd, useJsonLd } from "../composables/seo";
import {
  findTable,
  isFixedPrice,
  mats,
  pieces,
  priceText,
  productPath,
} from "../data/catalog";
import { hasReviews } from "../data/social-proof";
import { tableFaqs } from "../data/faqs";
import { storeOpen } from "../data/site";
import { videosFor } from "../data/videos";
import { useCart } from "../stores/cart";

const route = useRoute();
const router = useRouter();
const cart = useCart();
const table = computed(() => findTable(String(route.params.slug))!);
const mat = ref<string>("verde");
const engraving = ref("");
const shot = ref(0);
watch(table, () => {
  shot.value = 0;
  engraving.value = "";
});
const color = computed(() => mats.find((item) => item.id === mat.value)!);
const shots = computed(() => [
  table.value.image,
  ...(table.value.gallery ?? []),
]);
const fixed = computed(() => isFixedPrice(table.value.rangeCents));
const options = computed(() => [
  `Tapete ${color.value.name.toLowerCase()}`,
  ...(engraving.value.trim() ? [`Grabado: ${engraving.value.trim()}`] : []),
]);
const extras = computed(() =>
  pieces.filter((piece) =>
    table.value.rail
      ? piece.slug !== "estanterias"
      : ["bandeja-de-dados", "estanterias"].includes(piece.slug),
  ),
);
const has3d = computed(() => !!table.value.outer);
const clips = computed(() => videosFor(table.value.slug));

function buy() {
  cart.add(table.value, options.value);
  void router.push("/carrito");
}

const apart = ref<HTMLElement>();
const progress = useScroll(apart, { mode: "pin", still: 1 });
const explode = computed(() => span(progress.value, 0.08, 0.8));

// En móvil, precio y botón se quedan abajo al pasar la zona de compra.
const buyBox = ref<HTMLElement>();
const passed = ref(false);
let watcher: IntersectionObserver | undefined;
onMounted(() => {
  watcher = new IntersectionObserver(([entry]) => {
    passed.value = !entry.isIntersecting && entry.boundingClientRect.top < 0;
  });
  if (buyBox.value) watcher.observe(buyBox.value);
});
onBeforeUnmount(() => watcher?.disconnect());

useJsonLd(() => [
  productLd(table.value),
  faqLd(tableFaqs[table.value.slug]),
  breadcrumbLd([
    ["Mesas", "/mesas"],
    [table.value.name, productPath(table.value)],
  ]),
]);
</script>

<template>
  <div :key="table.slug">
    <section class="buy on-carbon">
      <div class="wrap grid">
        <div class="gallery">
          <ShotImg
            :key="shots[shot].src"
            class="main"
            v-bind="shots[shot]"
            eager
          />
          <div v-if="shots.length > 1" class="thumbs">
            <button
              v-for="(item, i) in shots"
              :key="item.src"
              type="button"
              :aria-current="i === shot || undefined"
              :aria-label="`Ver imagen ${i + 1}: ${item.alt}`"
              @click="shot = i"
            >
              <img :src="item.src" alt="" width="120" height="120" />
            </button>
          </div>
        </div>
        <div class="panel">
          <nav aria-label="Estás en">
            <RouterLink to="/mesas">Mesas</RouterLink>
          </nav>
          <h1>{{ table.name }}</h1>
          <p class="lead">{{ table.promise }}</p>
          <ul class="facts-line num">
            <li>{{ table.size }}</li>
            <li v-if="table.inner">
              Hueco {{ table.inner[0] }} × {{ table.inner[1] }}
            </li>
            <li>
              {{ table.players
              }}{{ table.slug === "topper" ? "" : " personas" }}
            </li>
          </ul>
          <p class="price">
            <b class="num">{{ priceText(table.rangeCents) }}</b>
            <span>{{
              fixed
                ? "IVA incluido, envío aparte"
                : "Precio previsto, con IVA. Envío aparte"
            }}</span>
          </p>
          <MatPicker v-model="mat" />
          <label v-if="table.slug !== 'topper'" class="field">
            <span>Grabado en el marco, si quieres</span>
            <input
              v-model="engraving"
              maxlength="40"
              placeholder="Mesa de los García, desde 2027"
            />
            <small
              >Precio por confirmar.
              <template v-if="has3d">
                <RouterLink
                  :to="{
                    path: '/monta-tu-mesa',
                    query: {
                      mesa: table.slug,
                      tapete: mat,
                      grabado: engraving || undefined,
                    },
                  }"
                  >Míralo en 3D</RouterLink
                >
              </template></small
            >
          </label>
          <div ref="buyBox" class="actions">
            <Btn v-if="storeOpen && fixed" @click="buy">Añadir al carrito</Btn>
            <template v-else>
              <Btn to="#avisame">Avísame cuando salga</Btn>
              <button type="button" class="link" @click="buy">
                Guardar en mi lista
              </button>
            </template>
          </div>
          <BuyFacts
            :name="table.name"
            :engraved="!!engraving.trim()"
            :stage="table.stage"
          />
        </div>
      </div>
    </section>

    <section class="section on-brown">
      <div class="wrap duo">
        <h2>¿Es para ti?</h2>
        <div class="who">
          <div>
            <h3>Sí, si</h3>
            <ul class="yes">
              <li v-for="item in table.fits" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div>
            <h3>Mejor no, si</h3>
            <ul class="nope">
              <li v-for="item in table.misses" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section
      v-if="table.slug === 'classic'"
      class="section on-felt"
      :style="{ '--felt': color.color }"
    >
      <JointEdge from="var(--brown)" />
      <div class="wrap">
        <div class="head"><h2>Quítale las tapas</h2></div>
        <LidReveal />
      </div>
    </section>

    <section v-if="table.outer" class="section on-plan">
      <div class="wrap">
        <div class="head split">
          <h2>¿Cabe en tu casa?</h2>
          <p class="lead">
            Mide {{ table.outer[0] }} × {{ table.outer[1] }} cm por fuera y el
            hueco, {{ table.inner![0] }} × {{ table.inner![1] }}.
            {{ table.innerNote }}
          </p>
        </div>
        <FitPlanner :model="table.slug" />
      </div>
    </section>

    <section v-if="has3d" ref="apart" class="apart on-carbon">
      <div class="apart-stage">
        <div class="wrap apart-copy">
          <h2>Por dentro no hay truco</h2>
          <p class="lead">
            Cinco partes que se atornillan. Se monta, se desmonta y cada una se
            puede cambiar.
          </p>
        </div>
        <Table3D
          class="apart-3d"
          :outer="table.outer!"
          :felt="color.color"
          :explode="explode"
          names
          :label="`${table.name} despiezada: patas, fondo, marco con el carril, tapete y tapas`"
        >
          <template #fallback>
            <ShotImg v-bind="table.image" />
          </template>
        </Table3D>
      </div>
    </section>

    <section class="section on-wood">
      <JointEdge from="var(--carbon)" />
      <div class="wrap">
        <div class="head split">
          <h2>{{ table.rail ? "Complétala" : "Lo que le va bien" }}</h2>
          <p class="lead">
            {{
              table.rail
                ? "Ninguna pieza es obligatoria. Se enganchan solas, así que puedes empezar sin nada y añadir."
                : "El Topper no lleva carril. Esto funciona en cualquier mesa."
            }}
          </p>
        </div>
        <div class="extras">
          <PieceTile v-for="piece in extras" :key="piece.slug" :piece="piece" />
        </div>
        <p v-if="cart.count" class="in-list">
          <RouterLink class="link" to="/carrito"
            >Ver mi lista ({{ cart.count }})</RouterLink
          >
        </p>
      </div>
    </section>

    <section class="section on-brown">
      <div class="wrap">
        <div class="duo">
          <div class="stack">
            <h2>Qué llega a tu casa</h2>
            <p class="lead" v-if="table.slug !== 'topper'">
              La mesa en bultos que puede mover una persona, los tornillos, la
              herramienta, el tapete puesto en su color y las instrucciones en
              papel.
            </p>
            <p class="lead" v-else>
              El Topper plegado, con su tapete puesto. Se abre y se usa.
            </p>
            <p>
              Las medidas y el peso de cada bulto saldrán aquí en cuanto
              embalemos la primera.
            </p>
          </div>
          <PhotoSlot
            :id="table.slug === 'topper' ? 'topper-plegado' : 'bultos'"
            ratio="16 / 9"
          />
        </div>
        <div class="clips">
          <VideoSlot v-for="id in clips" :id="id" :key="id" />
        </div>
      </div>
    </section>

    <section v-if="hasReviews(table.slug)" class="section on-carbon">
      <div class="wrap"><ProofBlock :product="table.slug" /></div>
    </section>

    <section class="section on-brown">
      <div class="wrap duo">
        <div class="stack sticky">
          <h2>Dudas de {{ table.name }}</h2>
          <p v-if="!hasReviews(table.slug)">
            Aún no hay opiniones. Solo podrá opinar quien la compre.
          </p>
        </div>
        <FaqList :items="tableFaqs[table.slug]" />
      </div>
    </section>

    <section
      v-if="!storeOpen || !fixed"
      id="avisame"
      class="section on-felt"
      style="--felt: var(--clay)"
    >
      <JointEdge from="var(--brown)" />
      <div class="wrap duo even">
        <div class="stack">
          <h2>Te avisamos cuando salga {{ table.name }}</h2>
          <p class="lead">{{ table.stage }}</p>
          <p>Apuntamos: {{ options.join(", ").toLowerCase() }}.</p>
        </div>
        <NotifyForm :product="table.name" :detail="options.join(', ')" />
      </div>
    </section>

    <section class="section on-carbon">
      <div class="wrap">
        <div class="head"><h2>¿Y si es otra?</h2></div>
        <div class="siblings">
          <RouterLink
            v-for="[slug, difference] in table.siblings"
            :key="slug"
            :to="`/mesas/${slug}`"
          >
            <ShotImg v-bind="findTable(slug)!.image" :tag="false" />
            <h3>{{ findTable(slug)!.name }}</h3>
            <p>{{ difference }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <div class="bar" :class="{ on: passed }" :inert="!passed">
      <span
        ><strong>{{ table.name }}</strong
        ><b class="num">{{ priceText(table.rangeCents) }}</b></span
      >
      <Btn v-if="storeOpen && fixed" @click="buy">Añadir</Btn>
      <Btn v-else to="#avisame">Avísame</Btn>
    </div>
  </div>
</template>

<style scoped>
.buy {
  padding: clamp(1.25rem, 3vw, 2.5rem) 0 var(--section);
}
.grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 4.5vw, 4.5rem);
  align-items: start;
}
.gallery {
  position: sticky;
  top: calc(var(--header) + 1.25rem);
}
.main {
  aspect-ratio: 1/1;
  max-height: calc(100svh - var(--header) - 9rem);
  width: 100%;
}
.thumbs {
  display: flex;
  gap: 0.6rem;
  margin-top: 0.7rem;
  & button {
    width: 84px;
    aspect-ratio: 1;
    padding: 0;
    border: 0;
    border-radius: 5px;
    overflow: hidden;
    background: none;
    opacity: 0.62;
    transition: opacity 200ms;
    &[aria-current],
    &:hover {
      opacity: 1;
    }
    &[aria-current] {
      box-shadow: 0 0 0 3px var(--amber);
    }
  }
  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.panel {
  display: grid;
  gap: 1.35rem;
  & nav a {
    color: var(--ink-2);
  }
  & h1 {
    font-size: clamp(3.4rem, 7vw, 5.6rem);
  }
}
.facts-line {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.5rem;
  color: var(--wood-hi);
}
.price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.3rem 0.9rem;
  & b {
    font-size: 2.5rem;
    line-height: 1.1;
    color: var(--ink);
  }
}
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  & .btn {
    flex: 1 1 260px;
  }
}
.who {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  & ul {
    margin-top: 1rem;
  }
  & li {
    position: relative;
    padding: 0.6rem 0 0.6rem 2.1rem;
    border-top: 1px solid var(--line);
    font-size: 1.12rem;
    line-height: 1.4;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.98rem;
      width: 1.15rem;
      aspect-ratio: 1;
      border-radius: 3px;
      background: var(--forest);
      box-shadow:
        inset 0 0 0 5px var(--forest),
        inset 0 0 0 20px var(--parch);
    }
  }
  & .nope li::before {
    background: none;
    box-shadow: inset 0 0 0 2px var(--wood);
  }
}
.split {
  grid-template-columns: 7fr 5fr;
  align-items: end;
  gap: 1rem 3rem;
}
.apart {
  height: 260svh;
}
.apart-stage {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  background:
    radial-gradient(
      70% 60% at 62% 62%,
      rgb(197 164 125 / 0.3),
      transparent 75%
    ),
    var(--grain);
}
.apart-copy {
  position: relative;
  z-index: 1;
  padding-top: calc(var(--header) + 6vh);
  & h2 {
    max-width: 9ch;
  }
  & .lead {
    max-width: 30ch;
    margin-top: 1rem;
  }
}
.apart-3d {
  position: absolute;
  inset: var(--header) 0 0 22%;
}
.extras {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 2.5rem 1.25rem;
  @media (width <= 1180px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (width <= 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.in-list {
  margin-top: 2rem;
}
.clips {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 2rem;
  margin-top: clamp(2.5rem, 6vw, 5rem);
}
.clips > :only-child {
  max-width: 720px;
}
.siblings {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(1.25rem, 4vw, 4rem);
  & a {
    text-decoration: none;
  }
  & .shot {
    aspect-ratio: 16/10;
  }
  & img {
    transition: scale 900ms var(--ease);
  }
  & a:hover img {
    scale: 1.04;
  }
  & h3 {
    margin: 1rem 0 0.25rem;
    font-size: 2.2rem;
  }
}
.bar {
  display: none;
}
@media (width <= 900px) {
  .grid,
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
  .gallery {
    position: static;
  }
  .who {
    grid-template-columns: 1fr;
  }
  .siblings {
    gap: 1rem;
  }
  .siblings h3 {
    font-size: 1.6rem;
  }
  .apart-3d {
    inset: 34% 0 0;
  }
  .bar {
    position: fixed;
    z-index: 40;
    inset: auto 0 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem var(--gutter) calc(0.7rem + env(safe-area-inset-bottom));
    background: var(--carbon);
    box-shadow: 0 -10px 26px rgb(0 0 0 / 0.55);
    transform: translateY(110%);
    transition: transform 420ms var(--ease);
    &.on {
      transform: none;
    }
    & span {
      display: grid;
      line-height: 1.25;
    }
    & strong {
      font-family: var(--display);
      font-size: 1.3rem;
    }
  }
}
@media (prefers-reduced-motion: reduce) {
  .apart {
    height: auto;
  }
  .apart-stage {
    position: relative;
  }
}
</style>
