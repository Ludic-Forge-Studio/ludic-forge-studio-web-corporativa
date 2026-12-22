<script setup lang="ts">
import { computed, ref } from "vue";
import Btn from "../components/LidButton.vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import LeadForm from "../components/LeadForm.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import TopTable from "../components/TopTable.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { findTable, money, tables } from "../data/catalog";
import { clubFaqs } from "../data/faqs";
import { clamp } from "../composables/useScroll";

// Reparto en cuadrícula: cada mesa con 90 cm libres alrededor, compartidos
// entre vecinas.
const aisle = 90;
const length = ref(900);
const width = ref(600);
const slug = ref("classic");
const sized = tables.filter((table) => table.outer);
const table = computed(() => findTable(slug.value)!);
const plan = computed(() => {
  const [l, w] = table.value.outer!;
  const layout = (a: number, b: number, turned: boolean) => {
    const columns = Math.max(
      0,
      Math.floor((length.value - aisle) / (a + aisle)),
    );
    const rows = Math.max(0, Math.floor((width.value - aisle) / (b + aisle)));
    return { columns, rows, turned, count: columns * rows };
  };
  const straight = layout(l, w, false);
  const turned = layout(w, l, true);
  return turned.count > straight.count ? turned : straight;
});
const seats = computed(() => Number(table.value.players.split("–")[1]));
const spots = computed(() => {
  const { columns, rows } = plan.value;
  return Array.from({ length: columns * rows }, (_, i) => ({
    x: (length.value / columns) * ((i % columns) + 0.5),
    y: (width.value / rows) * (Math.floor(i / columns) + 0.5),
  }));
});
const cost = computed(() => {
  const [low, high] = table.value.rangeCents.map((c) => c * plan.value.count);
  return low === high ? money(low) : `${money(low)} a ${money(high)}`;
});
const chairs = computed(() =>
  slug.value === "compact"
    ? ([1, 1, 1, 1] as const)
    : slug.value === "classic"
      ? ([2, 1, 2, 1] as const)
      : ([3, 1, 3, 1] as const),
);
const place = ref("");
const meters = (cm: number) => `${(cm / 100).toLocaleString("es-ES")} m`;
useJsonLd(() => faqLd(clubFaqs));
</script>

<template>
  <section class="intro on-felt" style="--felt: var(--steel-deep)">
    <div class="wrap grid">
      <div class="stack">
        <h1>¿Cuántas partidas caben en tu local?</h1>
        <p class="lead">
          Para clubes, tiendas, ludotecas y bares de juegos. Pon los metros y te
          repartimos las mesas, con pasillo entre todas.
        </p>
        <label class="slider"
          ><span
            >Largo <b class="num">{{ meters(length) }}</b></span
          ><input
            v-model.number="length"
            type="range"
            min="300"
            max="1600"
            step="50"
        /></label>
        <label class="slider"
          ><span
            >Ancho <b class="num">{{ meters(width) }}</b></span
          ><input
            v-model.number="width"
            type="range"
            min="300"
            max="1000"
            step="50"
        /></label>
        <div class="chips" role="group" aria-label="Mesa">
          <button
            v-for="item in sized"
            :key="item.slug"
            type="button"
            class="chip"
            style="--felt: var(--clay)"
            :aria-pressed="item.slug === slug"
            @click="slug = item.slug"
          >
            {{ item.name }}
          </button>
        </div>
      </div>
      <div>
        <div class="area">
          <div class="room" :style="{ '--rl': length, '--rw': width }">
            <div
              v-for="(spot, i) in spots"
              :key="slug + i"
              class="spot"
              :class="{ turned: plan.turned }"
              :style="{
                '--x': spot.x,
                '--y': spot.y,
                '--n': clamp(i, 0, 24),
              }"
            >
              <TopTable
                :outer="table.outer!"
                :inner="table.inner!"
                :chairs="chairs"
                :felt="['var(--forest)', 'var(--clay)', 'var(--steel)'][i % 3]"
              />
            </div>
          </div>
        </div>
        <p class="result" aria-live="polite">
          <b class="num">{{ plan.count }}</b> mesas,
          <b class="num">{{ plan.count * seats }}</b> jugadores.
          <span>{{ cost }} en mesas, con IVA y sin envío.</span>
        </p>
      </div>
    </div>
  </section>

  <section class="section on-wood">
    <JointEdge from="var(--steel-deep)" />
    <div class="wrap duo">
      <h2>En un local se nota otra cosa</h2>
      <dl class="points">
        <div>
          <dt>Se cambia lo que se gasta</dt>
          <dd>Tapete, tapas y herrajes se venden sueltos.</dd>
        </div>
        <div>
          <dt>Con tapas es una mesa normal</dt>
          <dd>Torneo por la mañana y taller de pintura por la tarde.</dd>
        </div>
        <div>
          <dt>Cada color, una zona</dt>
          <dd>
            Verde para tablero, azul para wargames. La gente se ubica sola.
          </dd>
        </div>
        <div>
          <dt>Mismo precio que en casa</dt>
          <dd>Sin tarifas escondidas ni pedido mínimo.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="section on-brown">
    <div class="wrap duo even">
      <PhotoSlot id="local-con-mesa" ratio="4 / 3" />
      <div class="stack">
        <h2>Buscamos la primera mesa de prueba</h2>
        <p class="lead">
          Queremos dejar una Classic montada en un club o una tienda donde se
          juegue cada semana.
        </p>
        <p>
          Tú la usas y nos cuentas qué falla. Nosotros aprendemos y mandamos
          allí a quien quiera verla. Las condiciones las hablamos.
        </p>
        <Btn to="#hablemos">Quiero ser yo</Btn>
      </div>
    </div>
  </section>

  <section id="hablemos" class="section on-carbon">
    <div class="wrap duo even">
      <div>
        <h2 class="ask">Cuéntanos tu local</h2>
        <FaqList :items="clubFaqs" />
      </div>
      <LeadForm
        kind="club"
        full
        cta="Enviar"
        message-label="¿Qué tenéis en mente?"
        :extra="{
          local: place,
          medidas: `${meters(length)} × ${meters(width)}`,
          mesas: `${plan.count} ${table.name}`,
        }"
      >
        <label class="field"
          ><span>Nombre del local</span
          ><input
            v-model="place"
            autocomplete="organization"
            maxlength="120"
            required
        /></label>
        <p class="small">
          Van con el mensaje las medidas y las {{ plan.count }} mesas que has
          puesto arriba.
        </p>
      </LeadForm>
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding: clamp(2rem, 5vw, 4rem) 0 clamp(4rem, 8vw, 7rem);
}
.grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.5rem, 5vw, 5rem);
  align-items: center;
  & .stack {
    justify-items: stretch;
    gap: 1.3rem;
  }
  & h1 {
    font-size: clamp(2.7rem, 5.4vw, 4.7rem);
  }
}
.slider {
  font-weight: 620;
  & span {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  & b {
    font-size: 1.35rem;
  }
}
.area {
  container-type: size;
  display: grid;
  place-items: center;
  height: clamp(300px, 40vw, 540px);
}
.room {
  --u: min(100cqw / (var(--rl) + 24), 100cqh / (var(--rw) + 24));
  position: relative;
  width: calc(var(--rl) * var(--u));
  height: calc(var(--rw) * var(--u));
  background: #a3774a var(--plank) 0 0 / calc(420 * var(--u));
  box-shadow:
    0 0 0 calc(12 * var(--u)) #191715,
    inset 0 0 calc(80 * var(--u)) rgb(30 14 4 / 0.6);
}
.spot {
  position: absolute;
  left: calc(var(--x) * var(--u));
  top: calc(var(--y) * var(--u));
  translate: -50% -50%;
  animation: land 620ms calc(var(--n) * 28ms) var(--ease) both;
  &.turned {
    rotate: 90deg;
  }
}
@keyframes land {
  from {
    scale: 1.5;
    opacity: 0;
  }
}
.result {
  margin-top: 1.6rem;
  max-width: none;
  font-family: var(--display);
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--ink);
  & span {
    display: block;
    margin-top: 0.4rem;
    font-family: var(--sans);
    font-size: 1.05rem;
    font-weight: 400;
    color: var(--ink-2);
  }
}
.points {
  & > div {
    padding: 1.2rem 0;
    border-top: 2px solid var(--line);
  }
  & dt {
    font-family: var(--display);
    font-size: 1.9rem;
    font-weight: 700;
    line-height: 1.1;
  }
  & dd {
    margin-top: 0.3rem;
    color: var(--ink-2);
  }
}
.ask {
  margin-bottom: 2rem;
}
@media (width <= 900px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
