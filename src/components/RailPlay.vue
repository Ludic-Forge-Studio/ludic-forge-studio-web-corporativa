<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { findPiece, priceText, productPath } from "../data/catalog";
import { clamp } from "../composables/useScroll";

// El canto de la mesa visto desde tu silla. Las piezas se arrastran por la
// ranura y se empujan entre ellas en vez de atravesarse.
const slugs = ["bandejas", "portacartas", "posavasos", "tablero-de-jugador"];
const start: Record<string, number> = {
  bandejas: 0.14,
  portacartas: 0.4,
  posavasos: 0.62,
  "tablero-de-jugador": 0.85,
};
const widths: Record<string, number> = {
  bandejas: 0.19,
  portacartas: 0.17,
  posavasos: 0.1,
  "tablero-de-jugador": 0.2,
};
const items = slugs.map((slug) => findPiece(slug)!);
const at = reactive({ ...start });
const selected = ref("portacartas");
const piece = computed(() => findPiece(selected.value)!);
const rail = ref<HTMLElement>();
const active = ref("");
const scene = ref<HTMLElement>();
// En el móvil el canto es más ancho que la pantalla: empieza por el centro.
onMounted(() => {
  const box = scene.value!;
  box.scrollLeft = (box.scrollWidth - box.clientWidth) * 0.36;
});
let grab = { x: 0, from: 0 };

/** Coloca la pieza y aparta a las vecinas que toque. */
function put(slug: string, value: number) {
  const order = [...slugs].sort((a, b) => at[a] - at[b]);
  const index = order.indexOf(slug);
  const half = (s: string) => widths[s] / 2;
  const sum = (list: string[]) =>
    list.reduce((total, s) => total + widths[s], 0);
  const before = order.slice(0, index);
  const after = order.slice(index + 1);
  at[slug] = clamp(
    value,
    sum(before) + half(slug),
    1 - sum(after) - half(slug),
  );
  let edge = at[slug] - half(slug);
  for (const s of before.reverse()) {
    at[s] = Math.min(at[s], edge - half(s));
    edge = at[s] - half(s);
  }
  edge = at[slug] + half(slug);
  for (const s of after) {
    at[s] = Math.max(at[s], edge + half(s));
    edge = at[s] + half(s);
  }
}
function down(event: PointerEvent, slug: string) {
  selected.value = active.value = slug;
  grab = { x: event.clientX, from: at[slug] };
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
}
function move(event: PointerEvent, slug: string) {
  if (active.value !== slug) return;
  put(slug, grab.from + (event.clientX - grab.x) / rail.value!.offsetWidth);
}
function key(event: KeyboardEvent, slug: string) {
  const step = { ArrowLeft: -0.03, ArrowRight: 0.03 }[event.key];
  if (!step) return;
  event.preventDefault();
  put(slug, at[slug] + step);
}
</script>

<template>
  <div class="play">
    <div ref="scene" class="scene">
      <div class="table">
        <div class="far" aria-hidden="true"></div>
        <div class="edge" aria-hidden="true"></div>
        <div ref="rail" class="rail">
          <button
            v-for="item in items"
            :key="item.slug"
            type="button"
            class="piece"
            :class="[item.slug, { active: active === item.slug }]"
            role="slider"
            :aria-label="`${item.name}, posición en el carril`"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-valuenow="Math.round(at[item.slug] * 100)"
            :style="{
              left: at[item.slug] * 100 + '%',
              width: widths[item.slug] * 100 + '%',
            }"
            @focus="selected = item.slug"
            @pointerdown="down($event, item.slug)"
            @pointermove="move($event, item.slug)"
            @pointerup="active = ''"
            @pointercancel="active = ''"
            @keydown="key($event, item.slug)"
          >
            <svg v-if="item.slug === 'bandejas'" viewBox="0 0 220 150">
              <g>
                <rect
                  v-for="[x, c] in [
                    [52, '#963f36'],
                    [78, '#963f36'],
                    [104, '#345b78'],
                    [131, '#d8b56e'],
                  ]"
                  :key="x"
                  :x="x"
                  y="33"
                  width="21"
                  height="21"
                  rx="3"
                  :fill="c"
                />
                <ellipse
                  v-for="n in 3"
                  :key="n"
                  cx="173"
                  :cy="54 - n * 5"
                  rx="17"
                  ry="5"
                  fill="#c98f45"
                  stroke="#7a4a1c"
                  stroke-width="1.5"
                />
              </g>
              <path
                class="w"
                d="M8 50h204v40a22 22 0 0 1-22 22H30A22 22 0 0 1 8 90z"
              />
              <path class="hi" d="M8 50h204v7H8z" />
              <path
                class="lo"
                d="M14 98a22 22 0 0 0 16 14h160a22 22 0 0 0 16-14z"
              />
            </svg>
            <svg v-else-if="item.slug === 'portacartas'" viewBox="0 0 200 150">
              <g
                v-for="([x, c], n) in [
                  [22, '#963f36'],
                  [62, '#345b78'],
                  [102, '#42664d'],
                  [142, '#bf8144'],
                ]"
                :key="x"
              >
                <g :transform="`translate(${x} -8) rotate(${(n - 1.5) * 1.6})`">
                  <rect width="36" height="70" rx="4" fill="#efe6d6" />
                  <rect x="4" y="4" width="28" height="60" rx="2" :fill="c" />
                  <path d="M18 22 27 34 18 46 9 34z" fill="#efe6d6" />
                </g>
              </g>
              <path
                class="w"
                d="M6 52h188v44a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z"
              />
              <path class="hi" d="M6 52h188v7H6z" />
              <path
                class="lo"
                d="M8 92h184v5a6 6 0 0 1-6 5H14a6 6 0 0 1-6-5z"
              />
            </svg>
            <svg v-else-if="item.slug === 'posavasos'" viewBox="0 0 120 170">
              <path
                d="M27 18h62l-5 118a7 7 0 0 1-7 6H39a7 7 0 0 1-7-6z"
                fill="#8c6a33"
                opacity=".55"
              />
              <path
                d="M28.5 38h59l-4 97a7 7 0 0 1-7 6h-37a7 7 0 0 1-7-6z"
                fill="#d18a2e"
              />
              <path d="M27 14h62l-1 26H28z" fill="#f3ead9" />
              <circle cx="40" cy="15" r="9" fill="#f3ead9" />
              <circle cx="58" cy="11" r="11" fill="#f3ead9" />
              <circle cx="76" cy="15" r="9" fill="#f3ead9" />
              <path
                class="w"
                d="M4 62h112v26a12 12 0 0 1-12 12H16A12 12 0 0 1 4 88z"
              />
              <path class="hi" d="M4 62h112v7H4z" />
              <path
                class="lo"
                d="M6 92a12 12 0 0 0 10 8h88a12 12 0 0 0 10-8z"
              />
            </svg>
            <svg v-else viewBox="0 0 240 150">
              <path d="M36 40h138l10 12H28z" fill="#efe6d6" />
              <path
                d="M50 44h70M46 48h96"
                stroke="#8a7a66"
                stroke-width="1.5"
              />
              <path d="M150 47 208 33l4 5-57 13z" fill="#bf8144" />
              <path d="m208 33 9 1-5 4z" fill="#efe6d6" />
              <path
                class="w"
                d="M4 52h232v16a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"
              />
              <path class="hi" d="M4 52h232v6H4z" />
              <path class="w" d="M40 74h22l-4 40H46zM178 74h22l-6 40h-12z" />
              <path class="lo" d="M4 68h232a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" />
            </svg>
            <span class="tab">{{ item.name }}</span>
          </button>
        </div>
      </div>
    </div>
    <p class="hint">Desliza el canto o arrastra una pieza.</p>
    <div class="wrap detail" aria-live="polite">
      <div>
        <p class="title">{{ piece.name }}</p>
        <p>{{ piece.uses[0] }}. {{ piece.uses[1] }}.</p>
      </div>
      <p class="num">{{ priceText(piece.rangeCents) }}</p>
      <RouterLink class="link" :to="productPath(piece)"
        >Ver la pieza</RouterLink
      >
    </div>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  height: clamp(280px, 38vw, 470px);
  overflow: auto hidden;
  scrollbar-width: none;
}
.table {
  position: relative;
  height: 100%;
  overflow: hidden;
}
.hint {
  display: none;
}
/* El tapete alejándose, con la luz de la lámpara encima */
.far {
  position: absolute;
  inset: 0 0 62%;
  background:
    radial-gradient(
      60% 130% at 50% 0,
      rgb(255 200 130 / 0.34),
      transparent 70%
    ),
    linear-gradient(rgb(10 8 6 / 0.85), rgb(10 8 6 / 0.1) 90%),
    var(--forest) var(--felt-noise);
}
.edge {
  position: absolute;
  inset: 38% 0 0;
  background: #c49564 var(--plank) 0 -40px / 1500px;
  box-shadow:
    inset 0 10px 0 rgb(255 238 208 / 0.45),
    inset 0 12px 2px rgb(80 45 15 / 0.35),
    inset 0 -70px 70px -30px rgb(30 16 6 / 0.75),
    0 -14px 22px rgb(0 0 0 / 0.55);
  /* La ranura */
  &::after {
    content: "";
    position: absolute;
    inset: 30% 0 auto;
    height: 12%;
    background: #1a110a;
    box-shadow:
      inset 0 7px 9px #000,
      0 2px 0 rgb(255 232 196 / 0.5);
  }
}
.rail {
  position: absolute;
  inset: 0 4vw;
}
.piece {
  position: absolute;
  top: 44%;
  padding: 0;
  border: 0;
  background: none;
  translate: -50% 0;
  cursor: grab;
  touch-action: pan-y;
  transition: translate 260ms var(--ease);
  & svg {
    width: 100%;
    overflow: visible;
    filter: drop-shadow(0 14px 10px rgb(20 10 4 / 0.55));
    pointer-events: none;
  }
  &.active {
    cursor: grabbing;
    z-index: 2;
    translate: -50% -6px;
  }
  &.posavasos {
    top: 38%;
  }
}
.w {
  fill: #d3a56e;
}
.hi {
  fill: #ecc896;
}
.lo {
  fill: #a87643;
}
.tab {
  position: absolute;
  left: 50%;
  bottom: -2.4rem;
  translate: -50%;
  padding: 0.15rem 0.6rem;
  border-radius: 4px;
  background: rgb(25 17 10 / 0.85);
  color: var(--parch);
  font-size: 0.86rem;
  font-weight: 600;
  white-space: nowrap;
}
.detail {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 1rem 2.5rem;
  align-items: center;
  min-height: 9rem;
  padding-block: 1.75rem 0;
  & .num {
    font-size: 1.5rem;
    color: var(--ink);
  }
}
@media (width <= 760px) {
  .scene {
    height: 330px;
  }
  .table {
    width: 820px;
  }
  .rail {
    inset-inline: 1rem;
  }
  .hint {
    display: block;
    padding: 0.8rem var(--gutter) 0;
    font-size: 0.95rem;
  }
  .detail {
    grid-template-columns: 1fr auto;
    & > div {
      grid-column: 1/-1;
    }
  }
}
</style>
