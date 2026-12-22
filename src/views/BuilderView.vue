<script setup lang="ts">
import { Check, Link2 } from "lucide-vue-next";
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Btn from "../components/LidButton.vue";
import MatPicker from "../components/MatPicker.vue";
import ShotImg from "../components/ShotImg.vue";
import Table3D from "../components/Table3DAsync";
import {
  findTable,
  isFixedPrice,
  mats,
  money,
  pieces,
  priceText,
  tables,
} from "../data/catalog";
import { builderNote } from "../data/faqs";
import { storeOpen } from "../data/site";
import { useCart } from "../stores/cart";

const route = useRoute();
const router = useRouter();
const cart = useCart();
const sized = tables.filter((table) => table.outer);
const options = pieces.filter((piece) => piece.category === "accesorios");

const text = (key: string) =>
  typeof route.query[key] === "string" ? (route.query[key] as string) : "";
const slug = ref(
  sized.some((table) => table.slug === text("mesa")) ? text("mesa") : "classic",
);
const mat = ref<string>(
  mats.some(({ id }) => id === text("tapete")) ? text("tapete") : "verde",
);
const chosen = ref(
  options
    .map((piece) => piece.slug)
    .filter((item) => text("piezas").split(",").includes(item)),
);
const engraving = ref(text("grabado").slice(0, 40));
const open = ref(chosen.value.length > 0);
const copied = ref(false);

const table = computed(() => findTable(slug.value)!);
const color = computed(() => mats.find(({ id }) => id === mat.value)!);
const total = computed(() =>
  [
    table.value,
    ...options.filter((piece) => chosen.value.includes(piece.slug)),
  ].reduce<[number, number]>(
    ([low, high], { rangeCents }) => [
      low + rangeCents[0],
      high + rangeCents[1],
    ],
    [0, 0],
  ),
);
function toggle(item: string) {
  chosen.value = chosen.value.includes(item)
    ? chosen.value.filter((value) => value !== item)
    : [...chosen.value, item];
  open.value = true;
}
// La mesa va en la dirección: se comparte copiando el enlace.
watch([slug, mat, chosen, engraving], () => {
  copied.value = false;
  void router.replace({
    query: {
      mesa: slug.value,
      tapete: mat.value,
      piezas: chosen.value.join(",") || undefined,
      grabado: engraving.value.trim() || undefined,
    },
  });
});
async function share() {
  try {
    if (navigator.share && matchMedia("(pointer: coarse)").matches)
      await navigator.share({
        title: `${table.value.name} de LudicForge`,
        url: location.href,
      });
    else {
      await navigator.clipboard.writeText(location.href);
      copied.value = true;
    }
  } catch {
    // Se ha cerrado el panel de compartir: no hay nada que hacer.
  }
}
function save() {
  cart.add(table.value, [
    `Tapete ${color.value.name.toLowerCase()}`,
    ...(engraving.value.trim() ? [`Grabado: ${engraving.value.trim()}`] : []),
  ]);
  for (const piece of options)
    if (chosen.value.includes(piece.slug) && !cart.has(piece.slug))
      cart.add(piece);
  void router.push("/carrito");
}
</script>

<template>
  <section class="builder on-carbon">
    <div class="stage" :style="{ '--felt': color.color }">
      <h1>Monta tu mesa</h1>
      <Table3D
        class="scene"
        :outer="table.outer!"
        :felt="color.color"
        :open="open"
        :pieces="chosen"
        :engraving="engraving"
        orbit
        :label="`${table.name} en 3D con tapete ${color.name.toLowerCase()}${open ? ', abierta' : ', tapada'}`"
      >
        <template #fallback>
          <ShotImg v-bind="table.image" />
        </template>
      </Table3D>
      <div class="modes" role="group" aria-label="Cómo se ve la mesa">
        <button
          type="button"
          class="chip"
          :aria-pressed="!open"
          @click="open = false"
        >
          Para comer
        </button>
        <button
          type="button"
          class="chip"
          :aria-pressed="open"
          @click="open = true"
        >
          Para jugar
        </button>
        <span class="small">Arrastra para girarla.</span>
      </div>
    </div>

    <form class="steps on-brown" @submit.prevent="save">
      <fieldset>
        <legend>Mesa</legend>
        <div class="tables">
          <button
            v-for="item in sized"
            :key="item.slug"
            type="button"
            :aria-pressed="item.slug === slug"
            @click="slug = item.slug"
          >
            <strong>{{ item.name }}</strong>
            <span>{{ item.size }}, {{ item.players }} personas</span>
            <b class="num">{{ priceText(item.rangeCents) }}</b>
          </button>
        </div>
      </fieldset>
      <MatPicker v-model="mat" />
      <fieldset>
        <legend>Piezas</legend>
        <div class="pieces">
          <button
            v-for="piece in options"
            :key="piece.slug"
            type="button"
            :aria-pressed="chosen.includes(piece.slug)"
            @click="toggle(piece.slug)"
          >
            <img :src="piece.image.src" alt="" width="64" height="64" />
            <span
              ><strong>{{ piece.name }}</strong
              ><b class="num">{{ priceText(piece.rangeCents) }}</b></span
            >
            <Check
              v-if="chosen.includes(piece.slug)"
              :size="20"
              aria-hidden="true"
            />
          </button>
        </div>
      </fieldset>
      <label class="field">
        <span>Grabado en el marco</span>
        <input
          v-model="engraving"
          maxlength="40"
          placeholder="Escribe y lo verás en la mesa"
        />
        <small
          >Precio por confirmar. Una mesa grabada no se puede devolver.</small
        >
      </label>
      <p class="small">{{ builderNote }}</p>

      <div class="total">
        <p>
          <b class="num">{{
            total[0] === total[1]
              ? money(total[0])
              : `${money(total[0])} a ${money(total[1])}`
          }}</b>
          <span
            >{{ isFixedPrice(total) ? "" : "Previsto. " }}Con IVA, sin envío{{
              engraving.trim() ? " ni grabado" : ""
            }}</span
          >
        </p>
        <Btn type="submit">{{
          storeOpen ? "Añadir al carrito" : "Guardar mi mesa"
        }}</Btn>
        <button type="button" class="link" @click="share">
          <Link2 :size="18" aria-hidden="true" />
          {{ copied ? "Enlace copiado" : "Compartir" }}
        </button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.builder {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(380px, 440px);
  align-items: start;
}
.stage {
  position: sticky;
  top: var(--header);
  height: calc(100svh - var(--header));
  overflow: hidden;
  /* La luz del cuarto coge un poco del color del tapete */
  background:
    radial-gradient(
      62% 52% at 50% 60%,
      color-mix(in srgb, var(--felt) 34%, #a5825c 46%),
      transparent 78%
    ),
    var(--grain), #201b17;
  transition: background 600ms;
  & h1 {
    position: absolute;
    z-index: 1;
    left: var(--gutter);
    top: clamp(1.25rem, 4vh, 2.75rem);
    font-size: clamp(2.6rem, 5vw, 4.4rem);
  }
}
.scene {
  position: absolute;
  inset: 0;
}
.modes {
  position: absolute;
  left: var(--gutter);
  bottom: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  & .small {
    margin-left: 0.5rem;
    color: var(--ink-2);
  }
}
.steps {
  display: grid;
  gap: 2rem;
  min-height: calc(100svh - var(--header));
  padding: 2rem 1.75rem 0;
  & legend {
    margin-bottom: 0.6rem;
    font-weight: 640;
  }
}
.tables {
  display: grid;
  gap: 0.5rem;
  & button {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: baseline;
    gap: 0 1rem;
    padding: 0.8rem 1rem;
    border: 0;
    border-radius: 6px;
    background: rgb(20 17 15 / 0.45);
    color: var(--ink);
    text-align: left;
    transition: background 200ms;
    &:hover {
      background: rgb(20 17 15 / 0.8);
    }
    &[aria-pressed="true"] {
      background: #c49564 var(--plank) 0 0 / 700px;
      color: #211811;
      & span {
        color: #3a2a1c;
      }
    }
  }
  & strong {
    font-family: var(--display);
    font-size: 1.6rem;
    line-height: 1.1;
  }
  & span {
    grid-column: 1;
    font-size: 0.94rem;
    color: var(--ink-2);
  }
  & b {
    grid-area: 1/2;
  }
}
.pieces {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  & button {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.4rem;
    border: 0;
    border-radius: 6px;
    background: rgb(20 17 15 / 0.45);
    color: var(--ink);
    font-size: 0.92rem;
    line-height: 1.25;
    text-align: left;
    &:hover {
      background: rgb(20 17 15 / 0.8);
    }
    &[aria-pressed="true"] {
      background: var(--forest) var(--felt-noise);
      color: #f6efe2;
    }
  }
  & img {
    width: 56px;
    height: 56px;
    border-radius: 4px;
  }
  & span {
    display: grid;
    flex: 1;
  }
  & strong {
    font-weight: 640;
  }
  & b {
    font-weight: 500;
  }
  & svg {
    flex: none;
    margin-right: 0.3rem;
  }
}
.total {
  position: sticky;
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1.25rem;
  margin: 0 -1.75rem;
  padding: 1rem 1.75rem 1.1rem;
  background: var(--brown);
  box-shadow: 0 -16px 22px -12px rgb(0 0 0 / 0.6);
  & p {
    flex: 1 0 100%;
    line-height: 1.35;
  }
  & p b {
    display: block;
    font-size: 1.75rem;
    color: var(--ink);
  }
  & .btn {
    flex: 1;
  }
}
@media (width <= 1000px) {
  .builder {
    grid-template-columns: minmax(0, 1fr);
  }
  .stage {
    z-index: 2;
    height: 46svh;
    & h1 {
      top: 0.9rem;
      font-size: 2rem;
    }
  }
  .modes {
    bottom: 0.8rem;
    & .small {
      display: none;
    }
  }
  .steps {
    padding-inline: var(--gutter);
  }
  .total {
    margin-inline: calc(-1 * var(--gutter));
    padding-inline: var(--gutter);
  }
}
@media (width <= 420px) {
  .pieces {
    grid-template-columns: 1fr;
  }
}
</style>
