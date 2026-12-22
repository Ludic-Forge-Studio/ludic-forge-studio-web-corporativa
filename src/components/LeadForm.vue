<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { contact, leadsUrl, whatsappUrl } from "../data/site";
import { leadText, useLead, type LeadKind } from "../composables/useLead";
import Btn from "./LidButton.vue";

const props = defineProps<{
  kind: LeadKind;
  cta: string;
  /** Datos que añade la página: mesa, medidas, lista… */
  extra?: Record<string, string>;
  /** Pide también nombre y mensaje. */
  full?: boolean;
  messageLabel?: string;
  messageHint?: string;
  done?: string;
}>();
const emit = defineEmits<{ sent: [] }>();

// Sin destino ni contacto, se avisa antes de que alguien escriba nada.
const otherWay = !!(contact.whatsapp || contact.email);
const deaf = !leadsUrl && !otherWay;

const id = useId();
const name = ref("");
const email = ref("");
const message = ref("");
const trap = ref("");
const { state, send } = useLead();
const copied = ref(false);
const fields = computed<Record<string, string>>(() => ({
  ...(props.full ? { nombre: name.value } : {}),
  email: email.value,
  ...props.extra,
  ...(props.full ? { mensaje: message.value } : {}),
}));
const text = computed(() => leadText(fields.value));
async function submit() {
  if (trap.value) return;
  copied.value = false;
  await send(props.kind, fields.value);
  if (state.value === "sent") emit("sent");
}
async function copy() {
  try {
    await navigator.clipboard.writeText(text.value);
    copied.value = true;
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div v-if="state === 'sent'" class="done" role="status">
    <h3>Recibido</h3>
    <p>
      {{ done ?? "Te contestamos a " + email + " en cuanto lo leamos." }}
    </p>
  </div>
  <form v-else class="lead" @submit.prevent="submit">
    <p v-if="deaf" class="alert">
      Todavía no recibimos mensajes desde la web. Estamos en ello.
    </p>
    <slot />
    <div class="base" :class="{ full }">
      <label v-if="full" class="field">
        <span>Tu nombre</span>
        <input v-model="name" autocomplete="name" maxlength="100" required />
      </label>
      <label class="field">
        <span>Tu correo</span>
        <input
          v-model="email"
          type="email"
          autocomplete="email"
          maxlength="200"
          placeholder="nombre@correo.com"
          required
        />
      </label>
    </div>
    <label v-if="full" class="field">
      <span>{{ messageLabel ?? "Cuéntanos" }}</span>
      <textarea v-model="message" maxlength="3000" required></textarea>
      <small v-if="messageHint">{{ messageHint }}</small>
    </label>
    <label class="sr" aria-hidden="true"
      >No rellenes esto <input v-model="trap" tabindex="-1" autocomplete="off"
    /></label>
    <div class="consent">
      <input :id="id" type="checkbox" required />
      <label :for="id"
        >He leído la
        <RouterLink to="/legal/privacidad">política de privacidad</RouterLink> y
        quiero que me escribáis sobre esto.</label
      >
    </div>
    <Btn type="submit" :busy="state === 'sending'">{{
      state === "sending" ? "Enviando…" : cta
    }}</Btn>
    <p v-if="state === 'error'" class="alert" role="alert">
      No se ha enviado. Comprueba la conexión y prueba otra vez.
    </p>
    <div v-if="state === 'offline'" class="alert" role="alert">
      <p>
        El formulario todavía no está conectado, así que no nos ha llegado nada.
        <template v-if="otherWay">Mándanoslo así:</template>
        <template v-else>Vuelve en unos días, por favor.</template>
      </p>
      <div v-if="otherWay" class="row">
        <button type="button" class="link" @click="copy">
          {{ copied ? "Copiado" : "Copiar el texto" }}
        </button>
        <a
          v-if="contact.whatsapp"
          class="link"
          :href="whatsappUrl(text)"
          target="_blank"
          rel="noopener"
          >Mandar por WhatsApp</a
        >
        <a
          v-if="contact.email"
          class="link"
          :href="`mailto:${contact.email}?body=${encodeURIComponent(text)}`"
          >Mandar por correo</a
        >
      </div>
    </div>
  </form>
</template>

<style scoped>
.lead {
  display: grid;
  gap: 1.25rem;
  justify-items: start;
  width: 100%;
}
.base {
  display: grid;
  gap: 1.25rem;
  width: 100%;
  &.full {
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  }
}
.consent {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  color: var(--ink-2);
  font-size: 0.95rem;
  line-height: 1.45;
  & input {
    flex: none;
    width: 24px;
    height: 24px;
    margin: 0;
    accent-color: var(--amber);
  }
  & a {
    color: var(--ink);
  }
}
.alert {
  width: 100%;
  padding: 1rem 1.2rem;
  border-radius: 5px;
  background: #14110f;
  color: #f3ddd2;
  --ink: var(--parch);
  --ink-2: #f3ddd2;
}
.done {
  display: grid;
  gap: 0.5rem;
  & h3 {
    font-size: 2.4rem;
  }
}
</style>
