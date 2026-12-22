<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import LeadForm from "../components/LeadForm.vue";
import type { LeadKind } from "../composables/useLead";
import { tables } from "../data/catalog";
import { contact, phoneUrl, whatsappUrl } from "../data/site";

const route = useRoute();
interface Reason {
  id: LeadKind | "otra";
  kind: LeadKind;
  name: string;
  label: string;
  hint?: string;
}
const reasons: Reason[] = [
  {
    id: "consulta",
    kind: "consulta",
    name: "Dudo entre mesas",
    label: "¿Qué dudas tienes?",
    hint: "Cuántos sois, a qué jugáis y cuánto mide el comedor.",
  },
  {
    id: "a-medida",
    kind: "a-medida",
    name: "Quiero algo a medida",
    label: "¿Qué necesitas?",
    hint: "Medidas, uso y dónde va a ir.",
  },
  {
    id: "club",
    kind: "club",
    name: "Tengo un club o una tienda",
    label: "Cuéntanos tu local",
  },
  {
    id: "pedido",
    kind: "pedido",
    name: "Es sobre un pedido",
    label: "¿Qué ha pasado?",
    hint: "Si algo ha llegado mal, dilo ya y te pediremos una foto.",
  },
  { id: "otra", kind: "consulta", name: "Otra cosa", label: "Cuéntanos" },
];
const about = typeof route.query.sobre === "string" ? route.query.sobre : "";
const id = ref<Reason["id"]>("consulta");
const reason = computed(() => reasons.find((item) => item.id === id.value)!);
const chosen = ref<string[]>(about ? [about] : []);
const order = ref("");
const place = ref("");
const names = computed(() => [
  ...new Set([...tables.map(({ name }) => name), ...(about ? [about] : [])]),
]);
function toggle(name: string) {
  chosen.value = chosen.value.includes(name)
    ? chosen.value.filter((item) => item !== name)
    : [...chosen.value, name];
}
const extra = computed<Record<string, string>>(() => ({
  motivo: reason.value.name,
  ...(id.value === "consulta" ? { mesas: chosen.value.join(", ") } : {}),
  ...(id.value === "pedido" ? { pedido: order.value } : {}),
  ...(id.value === "club" ? { local: place.value } : {}),
}));
</script>

<template>
  <section class="contact on-brown">
    <div class="wrap grid">
      <div class="side">
        <h1>Pregunta sin miedo</h1>
        <p class="lead">
          Contesta Jordi. Si es de madera y no lo sabe, se lo pregunta a Álex.
        </p>
        <ul class="ways">
          <li v-if="contact.whatsapp">
            <a :href="whatsappUrl('Hola, tengo una duda.')"
              ><strong>WhatsApp</strong>Lo más rápido</a
            >
          </li>
          <li v-if="contact.phone">
            <a :href="phoneUrl()"
              ><strong>{{ contact.phone }}</strong
              >Si prefieres hablar</a
            >
          </li>
          <li v-if="contact.email">
            <a :href="`mailto:${contact.email}`"
              ><strong>{{ contact.email }}</strong
              >Para mandar fotos y planos</a
            >
          </li>
          <li>
            <span
              ><strong>El taller</strong>{{ contact.place }}. Avisa antes de
              venir</span
            >
          </li>
        </ul>
      </div>
      <div class="paper">
        <fieldset>
          <legend>¿De qué va?</legend>
          <div class="chips">
            <button
              v-for="item in reasons"
              :key="item.id"
              type="button"
              class="chip"
              :aria-pressed="item.id === id"
              @click="id = item.id"
            >
              {{ item.name }}
            </button>
          </div>
        </fieldset>
        <LeadForm
          :kind="reason.kind"
          full
          cta="Enviar"
          :message-label="reason.label"
          :message-hint="reason.hint"
          :extra="extra"
        >
          <fieldset v-if="id === 'consulta'" class="field">
            <legend>Las que estás mirando</legend>
            <div class="chips">
              <button
                v-for="name in names"
                :key="name"
                type="button"
                class="chip"
                :aria-pressed="chosen.includes(name)"
                @click="toggle(name)"
              >
                {{ name }}
              </button>
            </div>
          </fieldset>
          <label v-if="id === 'pedido'" class="field"
            ><span>Número de pedido</span
            ><input v-model="order" maxlength="40" /><small
              >Está en el correo de confirmación.</small
            ></label
          >
          <label v-if="id === 'club'" class="field"
            ><span>Nombre del local</span
            ><input v-model="place" maxlength="120" autocomplete="organization"
          /></label>
        </LeadForm>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: clamp(2.5rem, 6vw, 5rem) 0 var(--section);
}
.grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}
.side {
  display: grid;
  gap: 1.5rem;
}
.ways li > * {
  display: block;
  padding: 1rem 0;
  border-top: 1px solid var(--line);
  color: var(--ink-2);
  text-decoration: none;
}
.ways a:hover strong {
  color: var(--amber-hi);
}
.ways strong {
  display: block;
  font-family: var(--display);
  font-size: 1.7rem;
  line-height: 1.15;
  color: var(--ink);
}
.paper {
  display: grid;
  gap: 1.75rem;
  padding: clamp(1.25rem, 3.5vw, 3rem);
  border-radius: 8px;
  background: var(--forest-deep) var(--felt-noise);
  --ink-2: #d9d3c4;
  /* Un hueco de mesa: marco de roble y fondo de tapete */
  box-shadow:
    inset 0 8px 20px rgb(0 0 0 / 0.55),
    0 0 0 12px #b98650,
    0 0 0 13px #6d4722,
    0 34px 44px -14px rgb(0 0 0 / 0.7);
  --felt: var(--clay);
  & legend {
    margin-bottom: 0.7rem;
    font-weight: 640;
  }
}
@media (width <= 900px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .paper {
    margin-inline: -0.2rem;
  }
}
</style>
