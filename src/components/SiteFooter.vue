<script setup lang="ts">
import { computed } from "vue";
import { tables, productPath } from "../data/catalog";
import { contact, phoneUrl, whatsappUrl } from "../data/site";
import BrandMark from "./BrandMark.vue";

const columns = [
  {
    title: "Mesas",
    links: [
      ...tables.map((table) => [productPath(table), table.name]),
      ["/accesorios", "Accesorios"],
      ["/a-medida", "A medida"],
      ["/cabe-en-casa", "¿Cabe en casa?"],
    ],
  },
  {
    title: "Jugar",
    links: [
      ["/juegos-de-mesa", "Juegos de mesa"],
      ["/rol", "Rol"],
      ["/wargames", "Wargames"],
      ["/para-el-comedor", "No juego, vivo con quien sí"],
      ["/clubes-y-tiendas", "Clubes y tiendas"],
      ["/monta-tu-mesa", "Monta tu mesa"],
    ],
  },
  {
    title: "Taller",
    links: [
      ["/el-taller", "Quiénes somos"],
      ["/el-taller#pruebas", "Las nueve pruebas"],
      ["/ayuda", "Ayuda"],
      ["/contacto", "Contacto"],
    ],
  },
];
const legal = [
  ["/legal/aviso-legal", "Aviso legal"],
  ["/legal/privacidad", "Privacidad"],
  ["/legal/cookies", "Cookies"],
  ["/legal/condiciones", "Condiciones de compra"],
  ["/legal/desistimiento", "Devolver un pedido"],
];
const direct = computed(() =>
  [
    contact.whatsapp && [whatsappUrl("Hola, tengo una duda."), "WhatsApp"],
    contact.phone && [phoneUrl(), contact.phone],
    contact.email && [`mailto:${contact.email}`, contact.email],
    contact.instagram && [contact.instagram, "Instagram"],
    contact.tiktok && [contact.tiktok, "TikTok"],
    contact.youtube && [contact.youtube, "YouTube"],
  ].filter((item) => !!item),
);
</script>

<template>
  <footer class="footer on-carbon">
    <div class="wrap grid">
      <div class="who">
        <BrandMark />
        <p>
          Mesas de abedul para comer y jugar. Las hacen dos hermanos en
          {{ contact.place }}.
        </p>
        <ul v-if="direct.length">
          <li v-for="[href, text] in direct" :key="text">
            <a class="link" :href="href">{{ text }}</a>
          </li>
        </ul>
        <RouterLink v-else class="link" to="/contacto">Escríbenos</RouterLink>
      </div>
      <nav
        v-for="column in columns"
        :key="column.title"
        :aria-label="column.title"
      >
        <h2>{{ column.title }}</h2>
        <ul>
          <li v-for="[to, text] in column.links" :key="to">
            <RouterLink :to="to">{{ text }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
    <div class="wrap base">
      <span>© {{ new Date().getFullYear() }} LudicForge Studio</span>
      <RouterLink v-for="[to, text] in legal" :key="to" :to="to">{{
        text
      }}</RouterLink>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding: clamp(3.5rem, 7vw, 6rem) 0 2rem;
}
/* El pie es el canto de la mesa: las capas del contrachapado a la vista */
.footer::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 14px;
  background: repeating-linear-gradient(
    #dcb988 0 2px,
    #9a6b3b 2px 3px,
    #cda06c 3px 5px,
    #7d5530 5px 6px
  );
}
.grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 2.5rem;
}
.who {
  display: grid;
  gap: 1rem;
  align-content: start;
  justify-items: start;
  & p {
    max-width: 32ch;
  }
}
h2 {
  margin-bottom: 0.6rem;
  font-size: 1.4rem;
  color: var(--wood);
}
nav a,
.base a {
  display: inline-block;
  padding: 0.28rem 0;
  color: var(--ink-2);
  text-decoration: none;
  &:hover {
    color: var(--parch);
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
}
.base {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.6rem;
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
  font-size: 0.9rem;
  color: var(--ink-2);
  & span {
    margin-right: auto;
    padding: 0.28rem 0;
  }
}
@media (width <= 820px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
  .who {
    grid-column: 1/-1;
  }
}
</style>
