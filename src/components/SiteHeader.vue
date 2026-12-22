<script setup lang="ts">
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-vue-next";
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { pieces, priceText, productPath, tables } from "../data/catalog";
import { contact, phoneUrl, whatsappUrl } from "../data/site";
import { useCart } from "../stores/cart";
import BrandMark from "./BrandMark.vue";
import Btn from "./LidButton.vue";

const cart = useCart();
const route = useRoute();
const open = ref<"" | "mesas" | "accesorios" | "juegas">("");
const mobile = ref(false);
const root = ref<HTMLElement>();

const players = [
  {
    to: "/juegos-de-mesa",
    name: "Juegos de mesa",
    text: "Tableros, cartas y tardes largas",
    felt: "var(--forest)",
  },
  {
    to: "/rol",
    name: "Rol",
    text: "Campañas que duran meses",
    felt: "var(--clay)",
  },
  {
    to: "/wargames",
    name: "Wargames",
    text: "De Kill Team a 6 × 4 pies",
    felt: "var(--steel)",
  },
  {
    to: "/clubes-y-tiendas",
    name: "Clubes y tiendas",
    text: "Para locales con mucha partida",
    felt: "var(--earth)",
  },
];
const menus = [
  { id: "mesas", name: "Mesas" },
  { id: "accesorios", name: "Accesorios" },
  { id: "juegas", name: "¿A qué juegas?" },
] as const;

function toggle(id: (typeof menus)[number]["id"]) {
  open.value = open.value === id ? "" : id;
}
async function setMobile(value: boolean) {
  mobile.value = value;
  document.documentElement.style.overflow = value ? "hidden" : "";
  if (value) {
    await nextTick();
    root.value?.querySelector<HTMLElement>("#menu a")?.focus();
  }
}
function onKey(event: KeyboardEvent) {
  if (event.key !== "Escape") return;
  if (open.value) {
    const id = open.value;
    open.value = "";
    root.value?.querySelector<HTMLElement>(`[data-menu=${id}]`)?.focus();
  }
  if (mobile.value) {
    void setMobile(false);
    root.value?.querySelector<HTMLElement>(".burger")?.focus();
  }
}
function onOutside(event: Event) {
  if (!root.value?.contains(event.target as Node)) open.value = "";
}
watch(
  () => route.fullPath,
  () => {
    open.value = "";
    void setMobile(false);
  },
);
onMounted(() => {
  document.addEventListener("keydown", onKey);
  document.addEventListener("pointerdown", onOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKey);
  document.removeEventListener("pointerdown", onOutside);
});
</script>

<template>
  <header ref="root" class="header">
    <div class="bar">
      <RouterLink to="/" class="home" aria-label="LudicForge, inicio">
        <BrandMark />
      </RouterLink>
      <nav class="desk" aria-label="Principal">
        <button
          v-for="menu in menus"
          :key="menu.id"
          type="button"
          class="item"
          :data-menu="menu.id"
          :aria-expanded="open === menu.id"
          :aria-controls="`panel-${menu.id}`"
          @click="toggle(menu.id)"
        >
          {{ menu.name }} <ChevronDown :size="16" aria-hidden="true" />
        </button>
        <RouterLink class="item" to="/el-taller">El taller</RouterLink>
        <RouterLink class="item" to="/ayuda">Ayuda</RouterLink>
      </nav>
      <div class="tools">
        <RouterLink to="/carrito" class="cart">
          <ShoppingBag :size="22" aria-hidden="true" />
          <span class="sr">Tu lista:</span>
          <b v-if="cart.count" class="num">{{ cart.count }}</b>
          <span v-else class="sr">vacía</span>
        </RouterLink>
        <Btn to="/monta-tu-mesa" class="cta">Monta tu mesa</Btn>
        <button
          type="button"
          class="burger"
          :aria-expanded="mobile"
          aria-controls="menu"
          @click="setMobile(!mobile)"
        >
          <component :is="mobile ? X : Menu" :size="26" aria-hidden="true" />
          <span class="sr">{{ mobile ? "Cerrar menú" : "Abrir menú" }}</span>
        </button>
      </div>
    </div>

    <div v-show="open === 'mesas'" id="panel-mesas" class="panel">
      <ul class="tables">
        <li v-for="table in tables" :key="table.slug">
          <RouterLink :to="productPath(table)">
            <img
              :src="table.image.src"
              alt=""
              width="300"
              height="300"
              loading="lazy"
            />
            <strong>{{ table.name }}</strong>
            <span>{{ table.size }}</span>
            <span>{{
              table.slug === "topper"
                ? "Sobre tu mesa"
                : table.players + " personas"
            }}</span>
          </RouterLink>
        </li>
      </ul>
      <p class="panel-foot">
        <RouterLink class="link" to="/mesas">Comparar las cinco</RouterLink>
        <RouterLink class="link" to="/cabe-en-casa"
          >¿Cabe en mi casa?</RouterLink
        >
        <RouterLink class="link" to="/a-medida"
          >Necesito otra medida</RouterLink
        >
      </p>
    </div>
    <div v-show="open === 'accesorios'" id="panel-accesorios" class="panel">
      <ul class="pieces">
        <li v-for="piece in pieces" :key="piece.slug">
          <RouterLink :to="productPath(piece)">
            <img
              :src="piece.image.src"
              alt=""
              width="72"
              height="72"
              loading="lazy"
            />
            <span
              ><strong>{{ piece.name }}</strong
              >{{ priceText(piece.rangeCents) }}</span
            >
          </RouterLink>
        </li>
      </ul>
      <p class="panel-foot">
        <RouterLink class="link" to="/accesorios"
          >Cómo funciona el carril</RouterLink
        >
      </p>
    </div>
    <div v-show="open === 'juegas'" id="panel-juegas" class="panel">
      <ul class="players">
        <li v-for="player in players" :key="player.to">
          <RouterLink
            :to="player.to"
            class="on-felt"
            :style="{ '--felt': player.felt }"
          >
            <strong>{{ player.name }}</strong>{{ player.text }}
          </RouterLink>
        </li>
      </ul>
      <p class="panel-foot">
        <RouterLink class="link" to="/para-el-comedor"
          >Yo no juego, pero vivo con quien sí</RouterLink
        >
      </p>
    </div>

    <nav v-show="mobile" id="menu" class="mobile" aria-label="Menú">
      <h2>Mesas</h2>
      <ul>
        <li v-for="table in tables" :key="table.slug">
          <RouterLink :to="productPath(table)"
            >{{ table.name }}<small>{{ table.size }}</small></RouterLink
          >
        </li>
        <li><RouterLink to="/mesas">Comparar las cinco</RouterLink></li>
      </ul>
      <h2>¿A qué juegas?</h2>
      <ul>
        <li v-for="player in players" :key="player.to">
          <RouterLink :to="player.to">{{ player.name }}</RouterLink>
        </li>
        <li><RouterLink to="/para-el-comedor">Yo no juego</RouterLink></li>
      </ul>
      <h2>Más</h2>
      <ul>
        <li><RouterLink to="/accesorios">Accesorios</RouterLink></li>
        <li><RouterLink to="/monta-tu-mesa">Monta tu mesa</RouterLink></li>
        <li><RouterLink to="/cabe-en-casa">¿Cabe en mi casa?</RouterLink></li>
        <li><RouterLink to="/a-medida">A medida</RouterLink></li>
        <li><RouterLink to="/el-taller">El taller</RouterLink></li>
        <li><RouterLink to="/ayuda">Ayuda</RouterLink></li>
        <li><RouterLink to="/contacto">Contacto</RouterLink></li>
        <li v-if="contact.whatsapp">
          <a :href="whatsappUrl('Hola, tengo una duda.')">WhatsApp</a>
        </li>
        <li v-if="contact.phone">
          <a :href="phoneUrl()"
            >Teléfono<small>{{ contact.phone }}</small></a
          >
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  z-index: 50;
  top: 0;
  background: var(--carbon) var(--grain);
  box-shadow: 0 1px 0 rgb(197 164 125 / 0.2);
}
.bar {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2.5vw, 2.5rem);
  height: var(--header);
  padding-inline: var(--gutter);
}
.home {
  text-decoration: none;
}
.desk {
  display: flex;
  gap: 0.2rem;
  margin-inline: auto;
}
.item {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 44px;
  padding: 0 0.85rem;
  border: 0;
  border-radius: 5px;
  background: none;
  color: var(--parch);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: background 200ms;
  & svg {
    transition: transform 260ms var(--ease);
  }
  &[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }
  &:hover,
  &[aria-expanded="true"] {
    background: var(--brown);
  }
  &.router-link-active {
    box-shadow: inset 0 -3px 0 var(--amber);
  }
}
.tools {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.cart {
  position: relative;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  color: var(--parch);
  & b {
    position: absolute;
    top: 2px;
    right: 0;
    min-width: 21px;
    padding: 0 0.3rem;
    border-radius: 5px;
    background: var(--parch);
    color: var(--carbon);
    font-size: 0.78rem;
    line-height: 21px;
    text-align: center;
  }
}
.cta {
  font-size: 0.98rem;
  & :deep(span) {
    min-height: 46px;
    padding-inline: 1.15rem;
  }
}
.burger {
  display: none;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 0;
  background: none;
  color: var(--parch);
}
.panel {
  position: absolute;
  inset: 100% 0 auto;
  padding: 1.75rem var(--gutter) 1.25rem;
  background: var(--brown) var(--grain);
  box-shadow: 0 30px 50px -20px rgb(0 0 0 / 0.8);
  animation: drop 360ms var(--ease);
  & a {
    text-decoration: none;
  }
  & strong {
    display: block;
    font-family: var(--display);
    font-size: 1.45rem;
    line-height: 1.1;
    color: var(--parch);
  }
}
@keyframes drop {
  from {
    clip-path: inset(0 0 100%);
  }
  to {
    clip-path: inset(0 0 -60px);
  }
}
.tables {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.25rem;
  & a {
    display: grid;
    gap: 0.1rem;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
  & img {
    width: 100%;
    aspect-ratio: 4/3;
    object-fit: cover;
    border-radius: 6px;
    margin-bottom: 0.5rem;
    transition: transform 500ms var(--ease);
  }
  & a:hover img {
    transform: translateY(-6px);
  }
}
.pieces {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem 1.5rem;
  & a {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    color: var(--ink-2);
    font-size: 0.95rem;
  }
  & img {
    width: 72px;
    height: 72px;
    border-radius: 6px;
  }
  & strong {
    font-size: 1.25rem;
  }
  & a:hover strong {
    color: var(--amber-hi);
  }
}
.players {
  display: grid;
  grid-template-columns: 3fr 3fr 3fr 2fr;
  gap: 0.75rem;
  padding-bottom: 0.75rem;
  & a {
    display: block;
    height: 100%;
    padding: 3.4rem 1.2rem 1.1rem;
    border-radius: 6px;
    box-shadow: inset 0 4px 12px rgb(0 0 0 / 0.45);
    transition: transform 420ms var(--ease);
    &:hover {
      transform: translateY(-5px);
    }
  }
  & strong {
    font-size: 1.75rem;
  }
}
.panel-foot {
  display: flex;
  gap: 2rem;
  max-width: none;
  margin-top: 1.1rem;
  & .link {
    text-decoration: underline;
    text-decoration-color: var(--amber);
  }
}
.mobile {
  position: absolute;
  inset: 100% 0 auto;
  height: calc(100dvh - var(--header));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.5rem var(--gutter) 4rem;
  background: var(--carbon) var(--grain);
  & h2 {
    margin: 1.5rem 0 0.25rem;
    font-size: 1.35rem;
    color: var(--wood);
  }
  & a {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--line);
    font-size: 1.2rem;
    font-weight: 600;
    text-decoration: none;
  }
  & small {
    font-weight: 400;
    font-size: 0.95rem;
    color: var(--ink-2);
  }
}
@media (width <= 1120px) {
  .desk {
    display: none;
  }
  .panel {
    display: none;
  }
  .tools {
    margin-left: auto;
  }
  .burger {
    display: grid;
  }
}
@media (width > 1120px) {
  .mobile {
    display: none;
  }
}
@media (width <= 560px) {
  .cta {
    display: none;
  }
}
</style>
