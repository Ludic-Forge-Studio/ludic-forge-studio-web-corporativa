<script setup lang="ts">
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-vue-next";
import { onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { catalogRepository, imagery, type ProductCategory } from "../catalog";
import { useDrafts } from "../drafts";
import ForgeMark from "./ForgeMark.vue";

const drafts = useDrafts();
const route = useRoute();
const menu = ref(false);
const productsOpen = ref(false);
const header = ref<HTMLElement>();
const productsButton = ref<HTMLButtonElement>();
const menuButton = ref<HTMLButtonElement>();
const categories: { label: string; category: ProductCategory }[] = [
  { label: "Mesas de juego", category: "mesas" },
  { label: "Accesorios", category: "accesorios" },
  { label: "Mobiliario", category: "mobiliario" },
];

function closeNavigation() {
  productsOpen.value = false;
  menu.value = false;
}
function dismissOutside(event: Event) {
  if (event.target instanceof Node && !header.value?.contains(event.target))
    closeNavigation();
}
function onEscape(event: KeyboardEvent) {
  if (productsOpen.value) {
    productsOpen.value = false;
    productsButton.value?.focus();
  } else if (menu.value) {
    closeNavigation();
    menuButton.value?.focus();
  } else return;
  event.preventDefault();
}

watch(() => route.fullPath, closeNavigation);
onMounted(() => {
  document.addEventListener("pointerdown", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", dismissOutside);
  document.removeEventListener("focusin", dismissOutside);
});
</script>

<template>
  <header ref="header" class="fh" @keydown.esc="onEscape">
    <div class="fh-inner">
      <RouterLink
        class="fh-brand"
        to="/"
        aria-label="LudicForge Studio, inicio"
        @click="closeNavigation"
      >
        <ForgeMark />
      </RouterLink>

      <nav
        id="principal"
        class="fh-nav"
        :class="{ open: menu }"
        aria-label="Navegación principal"
      >
        <div class="fh-products">
          <button
            ref="productsButton"
            class="fh-link fh-toggle"
            type="button"
            aria-controls="nav-productos"
            :aria-expanded="productsOpen"
            @click="productsOpen = !productsOpen"
          >
            Productos <ChevronDown :size="16" aria-hidden="true" />
          </button>
          <div v-show="productsOpen" id="nav-productos" class="fh-panel">
            <div class="fh-panel-inner">
              <section
                v-for="{ label, category } in categories"
                :key="category"
                class="fh-group"
              >
                <h2>
                  <RouterLink :to="'/' + category" @click="closeNavigation">
                    {{ label }} <ArrowRight :size="16" aria-hidden="true" />
                  </RouterLink>
                </h2>
                <ul>
                  <li
                    v-for="product in catalogRepository.list(category)"
                    :key="product.slug"
                  >
                    <RouterLink
                      :to="'/' + category + '/' + product.slug"
                      @click="closeNavigation"
                      >{{ product.name }}</RouterLink
                    >
                  </li>
                </ul>
              </section>
              <RouterLink
                class="fh-feature"
                to="/comparar"
                @click="closeNavigation"
              >
                <img
                  :src="imagery.classic"
                  alt=""
                  width="320"
                  height="160"
                  loading="lazy"
                />
                <span
                  >Comparar mesas <ArrowRight :size="16" aria-hidden="true"
                /></span>
              </RouterLink>
            </div>
          </div>
        </div>
        <RouterLink class="fh-link" to="/nuestra-marca" @click="closeNavigation"
          >Nuestra marca</RouterLink
        >
        <RouterLink class="fh-link" to="/fabricacion" @click="closeNavigation"
          >El taller</RouterLink
        >
        <RouterLink
          class="lf-btn fh-cta"
          to="/configurador"
          @click="closeNavigation"
          >Configura tu mesa</RouterLink
        >
      </nav>

      <div class="fh-tools">
        <RouterLink to="/buscar" aria-label="Buscar" @click="closeNavigation"
          ><Search :size="20"
        /></RouterLink>
        <RouterLink to="/cuenta" aria-label="Cuenta" @click="closeNavigation"
          ><User :size="20"
        /></RouterLink>
        <RouterLink
          class="fh-cart"
          to="/carrito"
          :aria-label="
            drafts.count ? 'Carrito, ' + drafts.count + ' unidades' : 'Carrito'
          "
          @click="closeNavigation"
          ><ShoppingBag :size="20" /><span
            v-if="drafts.count"
            class="fh-count"
            aria-hidden="true"
            >{{ drafts.count }}</span
          ></RouterLink
        >
        <button
          ref="menuButton"
          class="fh-menu"
          type="button"
          aria-controls="principal"
          :aria-expanded="menu"
          :aria-label="menu ? 'Cerrar menú' : 'Abrir menú'"
          @click="menu ? closeNavigation() : (menu = true)"
        >
          <X v-if="menu" :size="24" /><Menu v-else :size="24" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.fh {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgb(25 23 21 / 0.94);
  backdrop-filter: saturate(1.2) blur(10px);
  border-bottom: 1px solid var(--lf-iron);
  box-shadow: 0 12px 30px -24px rgb(0 0 0 / 0.9);
}
.fh-inner {
  width: min(calc(100% - 2 * var(--lf-gutter)), 1440px);
  min-height: var(--header);
  margin-inline: auto;
  display: flex;
  align-items: center;
  gap: 2rem;
}
.fh-brand {
  flex: none;
  padding-block: 0.4rem;
}
.fh-nav {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: auto;
}
.fh-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 44px;
  padding: 0.5rem 0.85rem;
  border: 0;
  background: none;
  color: var(--lf-parchment);
  font-size: 0.82rem;
  font-weight: 600;
  font-stretch: 112%;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  position: relative;
  transition: color var(--lf-fast);
  &::after {
    content: "";
    position: absolute;
    left: 0.85rem;
    right: 0.85rem;
    bottom: 0.45rem;
    height: 2px;
    background: var(--lf-amber);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--lf-fast);
  }
  &:hover,
  &.router-link-active {
    color: var(--lf-wood-hi);
    &::after {
      transform: scaleX(1);
    }
  }
  & svg {
    transition: transform var(--lf-fast);
  }
  &[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }
}
.fh-cta {
  min-height: 44px;
  padding: 0.6rem 1.1rem;
  font-size: 0.78rem;
  margin-left: 0.6rem;
}
.fh-tools {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  & > a,
  & > button {
    position: relative;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: var(--lf-radius);
    background: none;
    color: var(--lf-parchment);
    transition:
      color var(--lf-fast),
      background var(--lf-fast);
    &:hover {
      color: var(--lf-amber-hot);
      background: rgb(229 222 210 / 0.06);
    }
  }
}
.fh-count {
  position: absolute;
  top: 5px;
  right: 3px;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: 9px;
  background: var(--lf-clay);
  color: var(--lf-parchment);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}
.fh-menu {
  display: none !important;
}
.fh-products {
  position: relative;
}
.fh-panel {
  position: fixed;
  left: 0;
  right: 0;
  top: var(--header);
  background: var(--lf-carbon-2) var(--lf-grain);
  border-bottom: 1px solid var(--lf-iron);
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.9);
}
.fh-panel-inner {
  width: min(calc(100% - 2 * var(--lf-gutter)), 1440px);
  margin-inline: auto;
  padding-block: 2.2rem 2.6rem;
  display: grid;
  grid-template-columns: repeat(3, 1fr) 1.3fr;
  gap: 2.5rem;
}
.fh-group {
  & h2 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
    padding-bottom: 0.8rem;
    border-bottom: 1px solid var(--lf-iron);
  }
  & h2 a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    transition: color var(--lf-fast);
    &:hover {
      color: var(--lf-amber-hot);
    }
  }
  & ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.1rem;
  }
  & li a {
    display: block;
    padding: 0.35rem 0;
    color: var(--lf-text-soft);
    transition: color var(--lf-fast);
    &:hover {
      color: var(--lf-parchment);
    }
  }
}
.fh-feature {
  display: grid;
  gap: 0.9rem;
  align-content: start;
  & img {
    aspect-ratio: 2;
    border-radius: var(--lf-radius);
    box-shadow: inset 0 0 0 1px var(--lf-iron);
  }
  & span {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 650;
    font-stretch: 112%;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 0.84rem;
  }
  &:hover span {
    color: var(--lf-amber-hot);
  }
}

@media (width <= 1020px) {
  .fh-inner {
    gap: 0.5rem;
    justify-content: space-between;
  }
  .fh-menu {
    display: grid !important;
  }
  .fh-nav {
    display: none;
    position: fixed;
    inset: var(--header) 0 0;
    margin: 0;
    padding: 1.5rem var(--lf-gutter) 2.5rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    overflow-y: auto;
    background: var(--lf-carbon) var(--lf-grain);
    &.open {
      display: flex;
    }
  }
  .fh-link {
    justify-content: space-between;
    min-height: 60px;
    padding-inline: 0;
    font-family: var(--lf-display);
    font-size: 1.9rem;
    font-weight: 750;
    letter-spacing: 0.01em;
    border-bottom: 1px solid var(--lf-iron);
    &::after {
      display: none;
    }
  }
  .fh-toggle {
    width: 100%;
  }
  .fh-cta {
    margin: 1.8rem 0 0;
    min-height: 54px;
    font-size: 0.9rem;
  }
  .fh-panel {
    position: static;
    background: none;
    border: 0;
    box-shadow: none;
  }
  .fh-panel-inner {
    width: auto;
    grid-template-columns: 1fr;
    gap: 1.4rem;
    padding-block: 1.2rem 1.6rem;
  }
  .fh-group h2 {
    font-size: 1.15rem;
    margin-bottom: 0.4rem;
    padding-bottom: 0.5rem;
  }
  .fh-feature {
    display: none;
  }
}
@media (width <= 420px) {
  .fh-tools > a:nth-child(2) {
    display: none;
  }
}
</style>
