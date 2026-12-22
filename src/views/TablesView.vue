<script setup lang="ts">
import { computed, ref } from "vue";
import CloseBand from "../components/CloseBand.vue";
import Btn from "../components/LidButton.vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import ShotImg from "../components/ShotImg.vue";
import TopTable from "../components/TopTable.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { isFixedPrice, priceText, productPath, tables } from "../data/catalog";
import { tablesFaqs } from "../data/faqs";

type Answer = { id: string; name: string; out: Record<string, string> };
// Cada respuesta dice a qué mesas descarta y por qué.
const questions: { id: string; title: string; answers: Answer[] }[] = [
  {
    id: "cuantos",
    title: "¿Cuántos sois?",
    answers: [
      { id: "pocos", name: "2 a 4", out: { grand: "Os sobra mesa" } },
      {
        id: "seis",
        name: "5 o 6",
        out: {
          compact: "Solo caben 4",
          lounge: "Se queda pequeña",
        },
      },
      {
        id: "muchos",
        name: "7 u 8",
        out: {
          compact: "Solo caben 4",
          classic: "Llega hasta 6",
          lounge: "Se queda pequeña",
        },
      },
    ],
  },
  {
    id: "juego",
    title: "¿A qué jugáis?",
    answers: [
      { id: "tablero", name: "Tablero y cartas", out: {} },
      {
        id: "rol",
        name: "Rol",
        out: { lounge: "Muchas horas para una mesa baja" },
      },
      {
        id: "wargames",
        name: "Wargames a 2.000 puntos",
        out: {
          compact: "La batalla no cabe",
          classic: "La batalla no cabe",
          lounge: "La batalla no cabe",
          topper: "Medida sin confirmar",
        },
      },
    ],
  },
  {
    id: "donde",
    title: "¿Dónde va?",
    answers: [
      {
        id: "justo",
        name: "Comedor justo",
        out: { grand: "Pide 3,9 × 3,3 m", lounge: "Es de salón" },
      },
      {
        id: "grande",
        name: "Comedor grande",
        out: { lounge: "Es de salón" },
      },
      {
        id: "sofa",
        name: "Delante del sofá",
        out: {
          classic: "Es alta, de comedor",
          compact: "Es alta, de comedor",
          grand: "Es alta, de comedor",
          topper: "Necesita una mesa debajo",
        },
      },
      {
        id: "tengo",
        name: "Ya tengo mesa",
        out: {
          classic: "Cambiarías de mesa",
          compact: "Cambiarías de mesa",
          grand: "Cambiarías de mesa",
        },
      },
    ],
  },
];
const picked = ref<Record<string, string>>({});
const discarded = computed(() => {
  const out: Record<string, string> = {};
  for (const question of questions) {
    const answer = question.answers.find(
      ({ id }) => id === picked.value[question.id],
    );
    for (const [slug, reason] of Object.entries(answer?.out ?? {}))
      out[slug] ??= reason;
  }
  return out;
});
const left = computed(() =>
  tables.filter((table) => !discarded.value[table.slug]),
);
const verdict = computed(() => {
  if (!Object.values(picked.value).some(Boolean))
    return "Responde lo que quieras. Las que no encajen se apagan.";
  if (!left.value.length)
    return "Ninguna de catálogo encaja con todo. Cuéntanoslo y miramos una a medida.";
  const names = left.value.map(({ name }) => name).join(", ");
  return left.value.length === 1
    ? `La tuya es ${names}.`
    : `Te quedan ${names.replace(/, ([^,]*)$/, " y $1")}.`;
});
function pick(question: string, answer: string) {
  picked.value = {
    ...picked.value,
    [question]: picked.value[question] === answer ? "" : answer,
  };
}
// Las que siguen encendidas llegan marcadas al formulario del final.
const favourites = computed(() =>
  left.value.length < tables.length ? left.value.map(({ name }) => name) : [],
);
// Lounge y Topper no tienen medidas cerradas: van al final, con foto.
const drawn = computed(() =>
  tables
    .filter((table) => table.outer)
    .sort((a, b) => a.outer![0] - b.outer![0]),
);
const felts: Record<string, string> = {
  compact: "var(--steel)",
  classic: "var(--forest)",
  grand: "var(--clay)",
};
const rows = [
  { name: "Medida por fuera", value: (t: (typeof tables)[number]) => t.size },
  {
    name: "Hueco de juego",
    value: (t: (typeof tables)[number]) =>
      t.inner ? `${t.inner[0]} × ${t.inner[1]} cm` : "Por cerrar",
  },
  { name: "Personas", value: (t: (typeof tables)[number]) => t.players },
  {
    name: "Se come encima",
    value: (t: (typeof tables)[number]) => (t.slug === "topper" ? "No" : "Sí"),
  },
  {
    name: "Carril para piezas",
    value: (t: (typeof tables)[number]) => (t.rail ? "Sí" : "No"),
  },
  {
    name: "El juego más grande que cabe",
    value: (t: (typeof tables)[number]) =>
      ({
        classic: "Combat Patrol, 112 × 76 cm",
        compact: "Kill Team, 76 × 56 cm",
        grand: "6 × 4 pies, 183 × 122 cm",
      })[t.slug] ?? "Por confirmar",
  },
  {
    name: "Precio",
    value: (t: (typeof tables)[number]) =>
      priceText(t.rangeCents) +
      (isFixedPrice(t.rangeCents) ? "" : ", previsto"),
  },
];
useJsonLd(() => faqLd(tablesFaqs));
</script>

<template>
  <section class="chooser on-felt" style="--felt: var(--forest-deep)">
    <div class="wrap">
      <h1>Elige mesa en tres preguntas</h1>
      <div class="ask">
        <fieldset v-for="question in questions" :key="question.id">
          <legend>{{ question.title }}</legend>
          <div class="chips">
            <button
              v-for="answer in question.answers"
              :key="answer.id"
              type="button"
              class="chip"
              style="--felt: var(--clay)"
              :aria-pressed="picked[question.id] === answer.id"
              @click="pick(question.id, answer.id)"
            >
              {{ answer.name }}
            </button>
          </div>
        </fieldset>
      </div>
      <p class="verdict" aria-live="polite">{{ verdict }}</p>
      <ul class="lineup">
        <li
          v-for="table in drawn"
          :key="table.slug"
          :class="{ off: discarded[table.slug] }"
          :style="{ '--w': table.outer![0] }"
        >
          <RouterLink :to="productPath(table)">
            <TopTable
              :outer="table.outer!"
              :inner="table.inner!"
              :felt="felts[table.slug]"
              :lids="discarded[table.slug] ? [0, 0, 0] : undefined"
            />
            <strong>{{ table.name }}</strong>
          </RouterLink>
          <span>{{ discarded[table.slug] ?? table.size }}</span>
        </li>
        <li
          v-for="table in tables.filter((item) => !item.outer)"
          :key="table.slug"
          class="pic"
          :class="{ off: discarded[table.slug] }"
        >
          <RouterLink :to="productPath(table)">
            <img :src="table.image.src" alt="" width="300" height="300" />
            <strong>{{ table.name }}</strong>
          </RouterLink>
          <span>{{ discarded[table.slug] ?? table.place }}</span>
        </li>
      </ul>
      <p class="small scale">
        Compact, Classic y Grand están dibujadas a la misma escala. Lounge y
        Topper aún no tienen medidas cerradas.
      </p>
    </div>
  </section>

  <section class="list on-carbon">
    <article
      v-for="(table, i) in tables"
      :key="table.slug"
      :class="{ flip: i % 2 }"
    >
      <ShotImg v-bind="table.image" />
      <div class="stack">
        <h2>{{ table.name }}</h2>
        <p class="lead">{{ table.promise }}</p>
        <dl>
          <div>
            <dt>Te va si</dt>
            <dd>{{ table.fits.join(". ") }}.</dd>
          </div>
          <div>
            <dt>No te va si</dt>
            <dd>{{ table.misses.join(". ") }}.</dd>
          </div>
        </dl>
        <p class="price num">
          {{ priceText(table.rangeCents)
          }}<small v-if="!isFixedPrice(table.rangeCents)">, previsto</small>
        </p>
        <Btn :to="productPath(table)" variant="quiet">Ver {{ table.name }}</Btn>
      </div>
    </article>
  </section>

  <section class="section on-wood">
    <JointEdge from="var(--carbon)" />
    <div class="wrap">
      <div class="head"><h2>Las cinco, lado a lado</h2></div>
      <div class="scroll" tabindex="0" role="region" aria-label="Comparativa">
        <table>
          <thead>
            <tr>
              <td></td>
              <th v-for="table in tables" :key="table.slug" scope="col">
                <RouterLink :to="productPath(table)">{{
                  table.name
                }}</RouterLink>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.name">
              <th scope="row">{{ row.name }}</th>
              <td v-for="table in tables" :key="table.slug">
                {{ row.value(table) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section on-brown">
    <div class="wrap duo">
      <div class="stack sticky">
        <h2>Dudas al elegir</h2>
        <p>¿Tu hueco es raro o necesitas otra medida?</p>
        <Btn to="/a-medida" variant="quiet">Mesa a medida</Btn>
      </div>
      <FaqList :items="tablesFaqs" />
    </div>
  </section>

  <CloseBand
    title="¿Ya sabes cuál?"
    text="Déjanos el correo y te escribimos una vez, el día que se pueda comprar."
    from="var(--brown)"
    :preset="favourites"
  />
</template>

<style scoped>
.chooser {
  padding: clamp(2.5rem, 6vw, 5rem) 0 clamp(3rem, 6vw, 5rem);
}
h1 {
  max-width: 14ch;
}
.ask {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  margin-top: clamp(1.75rem, 3.5vw, 3rem);
  & legend {
    margin-bottom: 0.6rem;
    font-weight: 640;
  }
}
.verdict {
  min-height: 2.6em;
  margin-top: 1.6rem;
  max-width: none;
  font-family: var(--display);
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--wood-hi);
}
.lineup {
  --u: calc((min(100vw - 2 * var(--gutter), var(--wrap)) - 9rem) / 640);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 2rem 2.25rem;
  & li {
    transition:
      opacity 500ms,
      filter 500ms;
  }
  & a {
    display: grid;
    gap: 1.1rem;
    text-decoration: none;
    & .top,
    & img {
      transition: transform 500ms var(--ease);
    }
    &:hover .top,
    &:hover img {
      transform: translateY(-6px);
    }
  }
  & strong {
    font-family: var(--display);
    font-size: 1.7rem;
    line-height: 1;
  }
  & span {
    color: var(--ink-2);
  }
  & img {
    width: calc(80 * var(--u));
    min-width: 96px;
    border-radius: 6px;
  }
}
.off {
  & a {
    opacity: 0.42;
    filter: saturate(0.35);
  }
  & span {
    color: #ffd9c9;
  }
}
.scale {
  margin-top: 2rem;
}
.list {
  padding-block: var(--section);
  & article {
    display: grid;
    grid-template-columns: 7fr 5fr;
    gap: clamp(1.5rem, 6vw, 6rem);
    align-items: center;
    padding-right: max(var(--gutter), calc((100vw - var(--wrap)) / 2));
    & + article {
      margin-top: clamp(3.5rem, 8vw, 7rem);
    }
  }
  & .shot {
    aspect-ratio: 5/4;
    border-radius: 0 8px 8px 0;
  }
  & .flip {
    grid-template-columns: 5fr 7fr;
    padding-inline: max(var(--gutter), calc((100vw - var(--wrap)) / 2)) 0;
    & .shot {
      order: 2;
      border-radius: 8px 0 0 8px;
    }
  }
  & h2 {
    font-size: clamp(2.8rem, 6vw, 5rem);
  }
  & dl {
    display: grid;
    gap: 0.6rem;
  }
  & dl > div {
    display: grid;
    grid-template-columns: 6.4rem 1fr;
    gap: 0.75rem;
  }
  & dt {
    font-weight: 640;
  }
  & dd {
    color: var(--ink-2);
  }
}
.price {
  font-size: 1.7rem;
  color: var(--ink);
  & small {
    font-size: 1rem;
    font-weight: 400;
  }
}
.scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  min-width: 880px;
  border-collapse: collapse;
  color: var(--ink);
  & :is(th, td) {
    padding: 0.9rem 1rem 0.9rem 0;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: top;
    line-height: 1.4;
  }
  & thead th {
    font-family: var(--display);
    font-size: 1.8rem;
    & a {
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
  }
  & tbody th {
    width: 11rem;
    font-weight: 640;
  }
}
@media (width <= 800px) {
  .lineup {
    --u: calc((100vw - 2 * var(--gutter)) / 330);
    gap: 1.75rem 1.5rem;
  }
  .list article,
  .list .flip {
    grid-template-columns: minmax(0, 1fr);
    padding-inline: 0;
    & .shot {
      order: 0;
      border-radius: 0;
    }
    & .stack {
      padding-inline: var(--gutter);
    }
  }
}
</style>
