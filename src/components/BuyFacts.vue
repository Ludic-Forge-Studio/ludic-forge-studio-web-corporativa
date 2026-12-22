<script setup lang="ts">
import { contact, leadTime, storeOpen, whatsappUrl } from "../data/site";
// Lo que se busca junto al botón: envío, plazo, devolución y garantía.
defineProps<{ name: string; engraved?: boolean; stage?: string }>();
</script>

<template>
  <dl class="facts">
    <div>
      <dt>Envío</dt>
      <dd>
        A la península. El precio depende de tu provincia y lo ves antes de
        pagar.
      </dd>
    </div>
    <div>
      <dt>{{ storeOpen ? "Plazo" : "Estado" }}</dt>
      <dd>
        {{
          storeOpen ? leadTime || "Te lo confirmamos antes de pagar." : stage
        }}
      </dd>
    </div>
    <div>
      <dt>Devolución</dt>
      <dd>
        {{ engraved ? "Con grabado no se puede devolver." : "14 días." }}
        <RouterLink to="/legal/desistimiento">Cómo va</RouterLink>
      </dd>
    </div>
    <div>
      <dt>Garantía</dt>
      <dd>3 años</dd>
    </div>
    <div v-if="contact.whatsapp">
      <dt>¿Dudas?</dt>
      <dd>
        <a
          :href="whatsappUrl(`Hola, tengo una duda sobre ${name}.`)"
          target="_blank"
          rel="noopener"
          >Pregunta por WhatsApp</a
        >
      </dd>
    </div>
    <div v-else>
      <dt>¿Dudas?</dt>
      <dd>
        <RouterLink :to="{ path: '/contacto', query: { sobre: name } }"
          >Pregúntanos</RouterLink
        >
      </dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  border-top: 1px solid var(--line);
  font-size: 0.98rem;
  & > div {
    display: grid;
    grid-template-columns: 6.5rem 1fr;
    gap: 0.75rem;
    padding: 0.65rem 0;
    border-bottom: 1px solid var(--line);
  }
}
dt {
  font-weight: 640;
}
dd {
  color: var(--ink-2);
}
a {
  color: var(--ink);
}
</style>
