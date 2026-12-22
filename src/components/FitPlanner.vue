<script setup lang="ts">
import { RotateCw, LocateFixed } from "lucide-vue-next";
import { computed, ref, watch } from "vue";
import { productPath, tables, type Size } from "../data/catalog";
import { fitGame, games, type Player } from "../data/games";
import { clamp } from "../composables/useScroll";
import TopTable from "./TopTable.vue";

const props = defineProps<{
  /** Fija la mesa y quita el selector. */
  model?: string;
  /** Mesa con la que empieza, que luego se puede cambiar. */
  initial?: string;
  player?: Player;
}>();

const seat = 75; // sacar la silla
const pass = 90; // pasar por detrás
const sized = tables.filter((table) => table.outer && table.inner);
const slug = ref(props.model ?? props.initial ?? "classic");
watch(
  () => props.model,
  (value) => value && (slug.value = value),
);
const table = computed(() => sized.find((item) => item.slug === slug.value)!);
const roomLength = ref(slug.value === "grand" ? 420 : 380);
const roomWidth = ref(slug.value === "grand" ? 350 : 300);
const turned = ref(false);
/** Desplazamiento respecto al centro de la habitación, en cm. */
const offset = ref({ x: 0, y: 0 });

const list = computed(() =>
  props.player ? games.filter((game) => game.player === props.player) : games,
);
const gameId = ref(props.player === "wargames" ? "combat-patrol" : "");
const game = computed(() => games.find((item) => item.id === gameId.value));

const footprint = computed<Size>(() => {
  const [length, width] = table.value.outer!;
  return turned.value ? [width, length] : [length, width];
});
const enters = computed(
  () =>
    footprint.value[0] <= roomLength.value &&
    footprint.value[1] <= roomWidth.value,
);
const limit = computed(() => ({
  x: Math.max(0, (roomLength.value - footprint.value[0]) / 2),
  y: Math.max(0, (roomWidth.value - footprint.value[1]) / 2),
}));
const place = computed(() => ({
  x: clamp(offset.value.x, -limit.value.x, limit.value.x),
  y: clamp(offset.value.y, -limit.value.y, limit.value.y),
}));
const gaps = computed(() => ({
  arriba: Math.round(limit.value.y + place.value.y),
  derecha: Math.round(limit.value.x - place.value.x),
  abajo: Math.round(limit.value.y - place.value.y),
  izquierda: Math.round(limit.value.x + place.value.x),
}));
const blocked = computed(() =>
  Object.entries(gaps.value)
    .filter(([, gap]) => gap < seat)
    .map(([side]) => side),
);
const room = computed(() => {
  if (!enters.value)
    return {
      state: "no",
      title: "No entra",
      text: "La mesa es más grande que la habitación. Prueba a girarla o con otra mesa.",
    };
  const values = Object.values(gaps.value);
  if (values.every((gap) => gap >= pass))
    return {
      state: "ok",
      title: "Cabe de sobra",
      text: "Os sentáis por los cuatro lados y se pasa por detrás.",
    };
  if (!blocked.value.length)
    return {
      state: "ok",
      title: "Cabe",
      text: "Os sentáis por los cuatro lados. Para pasar por detrás, alguien se arrima.",
    };
  if (blocked.value.length === 4)
    return {
      state: "no",
      title: "Demasiado justa",
      text: "Entra, pero no se pueden sacar las sillas por ningún lado.",
    };
  return {
    state: "tight",
    title: "Cabe, con un pero",
    text: `No se puede sacar la silla por ${blocked.value.length > 1 ? "estos lados" : "este lado"}: ${blocked.value.join(", ").replace(/, ([^,]*)$/, " y $1")}. Mueve la mesa o prueba otra.`,
  };
});
const fit = computed(
  () => game.value && fitGame(table.value.inner!, game.value.size),
);
const better = computed(() =>
  game.value && !fit.value?.ok
    ? sized.find((item) => fitGame(item.inner!, game.value!.size).ok)
    : undefined,
);

// Resumen que acompaña al plano fijo del móvil.
const brief = computed(() => {
  if (!game.value || !fit.value) return `${room.value.title}.`;
  return `${room.value.title}. ${game.value.name}: ${fit.value.ok ? "cabe" : "no cabe"}.`;
});

const board = ref<HTMLElement>();
const token = ref<HTMLElement>();
let grab: { x: number; y: number; from: { x: number; y: number } } | undefined;
const dragging = ref(false);
function down(event: PointerEvent) {
  grab = { x: event.clientX, y: event.clientY, from: { ...place.value } };
  dragging.value = true;
  token.value!.setPointerCapture(event.pointerId);
}
function move(event: PointerEvent) {
  if (!grab || !board.value) return;
  const unit = board.value.getBoundingClientRect().width / roomLength.value;
  offset.value = {
    x: grab.from.x + (event.clientX - grab.x) / unit,
    y: grab.from.y + (event.clientY - grab.y) / unit,
  };
}
function up() {
  grab = undefined;
  dragging.value = false;
  offset.value = { ...place.value };
}
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-10, 0],
  ArrowRight: [10, 0],
  ArrowUp: [0, -10],
  ArrowDown: [0, 10],
};
function key(event: KeyboardEvent) {
  const step = arrows[event.key];
  if (!step) return;
  event.preventDefault();
  offset.value = { x: place.value.x + step[0], y: place.value.y + step[1] };
}
const meters = (cm: number) =>
  (cm / 100).toLocaleString("es-ES", { minimumFractionDigits: 2 }) + " m";
const chairs = computed(() => {
  const long =
    table.value.slug === "compact" ? 1 : table.value.slug === "grand" ? 3 : 2;
  const [top, right, bottom, left] = turned.value
    ? [
        gaps.value.derecha,
        gaps.value.abajo,
        gaps.value.izquierda,
        gaps.value.arriba,
      ]
    : [
        gaps.value.arriba,
        gaps.value.derecha,
        gaps.value.abajo,
        gaps.value.izquierda,
      ];
  return [
    top >= seat ? long : 0,
    right >= seat ? 1 : 0,
    bottom >= seat ? long : 0,
    left >= seat ? 1 : 0,
  ] as const;
});
</script>

<template>
  <div class="planner">
    <form class="controls" @submit.prevent>
      <label class="slider">
        <span
          >Largo de la habitación
          <b class="num">{{ meters(roomLength) }}</b></span
        >
        <input
          v-model.number="roomLength"
          type="range"
          min="200"
          max="600"
          step="5"
          :aria-valuetext="meters(roomLength)"
        />
      </label>
      <label class="slider">
        <span
          >Ancho <b class="num">{{ meters(roomWidth) }}</b></span
        >
        <input
          v-model.number="roomWidth"
          type="range"
          min="200"
          max="500"
          step="5"
          :aria-valuetext="meters(roomWidth)"
        />
      </label>
      <fieldset v-if="!model">
        <legend>Mesa</legend>
        <div class="chips">
          <button
            v-for="item in sized"
            :key="item.slug"
            type="button"
            class="chip"
            :aria-pressed="item.slug === slug"
            @click="slug = item.slug"
          >
            {{ item.name }}
          </button>
        </div>
      </fieldset>
      <fieldset>
        <legend>¿A qué juegas?</legend>
        <div class="chips">
          <button
            v-for="item in list"
            :key="item.id"
            type="button"
            class="chip"
            :aria-pressed="item.id === gameId"
            @click="gameId = item.id === gameId ? '' : item.id"
          >
            {{ item.name }}
          </button>
        </div>
      </fieldset>
    </form>

    <div class="plan">
      <div class="pinned">
        <div class="area">
          <div
            ref="board"
            class="room"
            :style="{ '--rl': roomLength, '--rw': roomWidth }"
          >
            <span class="dim top num">{{ meters(roomLength) }}</span>
            <span class="dim left num">{{ meters(roomWidth) }}</span>
            <div
              ref="token"
              class="token"
              :class="{ dragging, no: !enters }"
              tabindex="0"
              role="group"
              :aria-label="`${table.name} en la habitación. Muévela con las flechas o arrastrando.`"
              :style="{
                '--x': place.x,
                '--y': place.y,
                '--turn': turned ? '90deg' : '0deg',
              }"
              @pointerdown="down"
              @pointermove="move"
              @pointerup="up"
              @pointercancel="up"
              @keydown="key"
            >
              <TopTable
                :outer="table.outer!"
                :inner="table.inner!"
                :chairs="chairs"
                felt="var(--forest)"
              >
                <div
                  v-if="game && fit"
                  class="game"
                  :class="{ out: !fit.ok }"
                  :style="{ '--gl': fit.size[0], '--gw': fit.size[1] }"
                >
                  <span :style="{ rotate: turned ? '-90deg' : '0deg' }">{{
                    game.name
                  }}</span>
                </div>
              </TopTable>
            </div>
            <template v-if="enters">
              <span
                v-for="(gap, side) in gaps"
                :key="side"
                class="gap num"
                :class="[side, { bad: gap < seat }]"
                :style="{
                  '--x': place.x,
                  '--y': place.y,
                  '--fl': footprint[0],
                  '--fw': footprint[1],
                  '--gap': gap,
                }"
                >{{ gap }}</span
              >
            </template>
          </div>
        </div>
        <p class="brief" :class="room.state" aria-hidden="true">{{ brief }}</p>
      </div>
      <div class="tools">
        <button type="button" class="link" @click="turned = !turned">
          <RotateCw :size="17" aria-hidden="true" /> Girar la mesa
        </button>
        <button
          type="button"
          class="link"
          :disabled="!place.x && !place.y"
          @click="offset = { x: 0, y: 0 }"
        >
          <LocateFixed :size="17" aria-hidden="true" /> Centrar
        </button>
        <span class="small">Arrastra la mesa. Medidas en cm.</span>
      </div>
      <div class="verdict" aria-live="polite">
        <div :class="room.state">
          <p class="title">{{ room.title }}</p>
          <p>{{ room.text }}</p>
        </div>
        <div v-if="game && fit" :class="fit.ok ? 'ok' : 'no'">
          <p class="title">{{ fit.ok ? "El juego también" : "El juego no" }}</p>
          <p v-if="fit.ok">
            {{ game.name }} ocupa {{ game.size[0] }} × {{ game.size[1] }} cm.
            Sobran {{ fit.spare[0] }} × {{ fit.spare[1] }} cm.
          </p>
          <p v-else>
            {{ game.name }} ocupa {{ game.size[0] }} × {{ game.size[1] }} cm y
            el hueco es de {{ table.inner![0] }} × {{ table.inner![1] }}.
            <template v-if="better">
              <button
                v-if="!model"
                type="button"
                class="link"
                @click="slug = better.slug"
              >
                Probar con {{ better.name }}
              </button>
              <RouterLink v-else class="link" :to="productPath(better)"
                >En {{ better.name }} sí cabe</RouterLink
              >
            </template>
          </p>
        </div>
        <RouterLink v-if="!model" class="link" :to="productPath(table)"
          >Ver {{ table.name }}</RouterLink
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.planner {
  display: grid;
  grid-template-columns: minmax(260px, 4fr) 8fr;
  gap: clamp(1.75rem, 4vw, 4rem);
  align-items: start;
}
.controls {
  display: grid;
  gap: 1.5rem;
  & legend {
    margin-bottom: 0.6rem;
    font-weight: 620;
    color: var(--ink);
  }
}
.slider {
  display: grid;
  gap: 0.2rem;
  font-weight: 620;
  & > span {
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
  height: clamp(320px, 62vh, 600px);
  overflow: clip;
  overflow-clip-margin: 30px;
}
.brief {
  display: none;
}
.room {
  --u: min(100cqw / (var(--rl) + 34), 100cqh / (var(--rw) + 34));
  position: relative;
  width: calc(var(--rl) * var(--u));
  height: calc(var(--rw) * var(--u));
  background:
    linear-gradient(rgb(105 80 59 / 0.2) 1px, transparent 1px) 0 0 /
      calc(50 * var(--u)) calc(50 * var(--u)),
    linear-gradient(90deg, rgb(105 80 59 / 0.2) 1px, transparent 1px) 0 0 /
      calc(50 * var(--u)) calc(50 * var(--u)),
    #f1ebe0;
  box-shadow:
    0 0 0 calc(7 * var(--u)) #302720,
    0 calc(12 * var(--u)) calc(24 * var(--u)) rgb(40 24 10 / 0.35);
}
.dim {
  position: absolute;
  z-index: 3;
  padding: 0.05rem 0.5rem;
  border-radius: 3px;
  background: #302720;
  color: var(--parch);
  font-size: 0.86rem;
  &.top {
    top: calc(-3.5 * var(--u));
    left: 50%;
    translate: -50% -50%;
  }
  &.left {
    left: calc(-3.5 * var(--u));
    top: 50%;
    translate: -50% -50%;
    rotate: -90deg;
  }
}
.token {
  position: absolute;
  left: calc(50% + var(--x) * var(--u));
  top: calc(50% + var(--y) * var(--u));
  translate: -50% -50%;
  rotate: var(--turn);
  cursor: grab;
  touch-action: none;
  border-radius: 6px;
  transition: rotate 600ms var(--ease);
  &.dragging {
    cursor: grabbing;
  }
  &.no {
    opacity: 0.55;
  }
}
.game {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: calc(var(--gl) * var(--u));
  height: calc(var(--gw) * var(--u));
  translate: -50% -50%;
  background: rgb(229 222 210 / 0.9);
  outline: 2px solid #241c15;
  outline-offset: -2px;
  transition:
    width 500ms var(--ease),
    height 500ms var(--ease);
  & span {
    padding: 0.2rem;
    color: #241c15;
    font-size: clamp(0.68rem, calc(9 * var(--u)), 0.95rem);
    font-weight: 650;
    line-height: 1.15;
    text-align: center;
  }
  &.out {
    background: repeating-linear-gradient(
      45deg,
      rgb(150 63 54 / 0.92) 0 10px,
      rgb(176 82 70 / 0.92) 10px 20px
    );
    & span {
      color: #fff3e2;
    }
  }
}
.gap {
  position: absolute;
  z-index: 2;
  pointer-events: none;
  padding: 0.1rem 0.45rem;
  border-radius: 3px;
  background: #f1ebe0;
  box-shadow: 0 0 0 1px rgb(105 80 59 / 0.5);
  color: #241c15;
  font-size: 0.9rem;
  translate: -50% -50%;
  &.bad {
    background: var(--clay);
    color: #fff3e2;
  }
  &.arriba {
    left: calc(50% + var(--x) * var(--u));
    top: calc(var(--gap) / 2 * var(--u));
  }
  &.abajo {
    left: calc(50% + var(--x) * var(--u));
    bottom: calc(var(--gap) / 2 * var(--u));
    translate: -50% 50%;
  }
  &.izquierda {
    top: calc(50% + var(--y) * var(--u));
    left: calc(var(--gap) / 2 * var(--u));
  }
  &.derecha {
    top: calc(50% + var(--y) * var(--u));
    right: calc(var(--gap) / 2 * var(--u));
    translate: 50% -50%;
  }
}
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1.4rem;
  padding-top: 0.75rem;
  color: var(--ink-2);
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
}
.verdict {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem 2rem;
  align-items: start;
  min-height: 7.5rem;
  margin-top: 1rem;
  & .title {
    font-size: 1.9rem;
  }
  & p {
    margin-top: 0.25rem;
  }
  & .ok .title {
    color: var(--forest-deep);
  }
  & .no .title {
    color: var(--clay);
  }
  & .tight .title {
    color: #7a4a14;
  }
  & > .link {
    justify-self: start;
  }
}
@media (width <= 900px) {
  /* El plano se queda a la vista mientras se mueven los mandos */
  .planner {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }
  .plan {
    display: contents;
  }
  .pinned {
    position: sticky;
    z-index: 5;
    top: var(--header);
    order: -2;
    margin-inline: calc(-1 * var(--gutter));
    padding: 0.4rem var(--gutter) 0.6rem;
    background: var(--surface);
    box-shadow: 0 14px 14px -14px rgb(40 24 10 / 0.5);
  }
  .area {
    height: 34svh;
    min-height: 220px;
  }
  .brief {
    display: block;
    color: var(--ink);
    font-weight: 650;
    text-align: center;
  }
  .tools {
    order: -1;
    padding-top: 0;
  }
  .verdict {
    margin-top: 0;
  }
}
</style>
