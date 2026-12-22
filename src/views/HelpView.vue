<script setup lang="ts">
import { computed, ref } from "vue";
import Btn from "../components/LidButton.vue";
import FaqList from "../components/FaqList.vue";
import VideoSlot from "../components/VideoSlot.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import { helpTopics } from "../data/faqs";
import { contact, phoneUrl, whatsappUrl } from "../data/site";
import type { VideoId } from "../data/videos";

const query = ref("");
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
const found = computed(() => {
  const words = normalize(query.value).split(/\s+/).filter(Boolean);
  if (!words.length) return helpTopics;
  return helpTopics
    .map((topic) => ({
      ...topic,
      items: topic.items.filter(({ q, a }) => {
        const text = normalize(`${topic.name} ${q} ${a}`);
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((topic) => topic.items.length);
});
const clips: Record<string, VideoId[]> = {
  montaje: ["montaje"],
  cuidados: ["tapas", "tapete"],
  repuestos: ["carril"],
};
useJsonLd(() => {
  const seen = new Set<string>();
  return faqLd(
    helpTopics
      .flatMap((topic) => topic.items)
      .filter(({ q }) => !seen.has(q) && seen.add(q)),
  );
});
</script>

<template>
  <section class="intro on-felt" style="--felt: var(--forest-deep)">
    <div class="wrap stack">
      <h1>¿Qué necesitas saber?</h1>
      <label class="search">
        <span class="sr">Buscar en la ayuda</span>
        <input
          v-model="query"
          class="input"
          type="search"
          placeholder="Envío, tapete, devolver…"
        />
      </label>
      <nav class="chips" aria-label="Temas">
        <a
          v-for="topic in helpTopics"
          :key="topic.id"
          class="chip"
          :href="`#${topic.id}`"
          @click="query = ''"
          >{{ topic.name }}</a
        >
      </nav>
    </div>
  </section>

  <section class="section on-carbon">
    <div class="wrap">
      <p v-if="!found.length" class="none" role="status">
        No hay nada con «{{ query }}».
        <RouterLink class="link" to="/contacto">Pregúntanoslo</RouterLink>
      </p>
      <div
        v-for="topic in found"
        :id="topic.id"
        :key="topic.id"
        class="duo topic"
      >
        <h2 class="sticky">{{ topic.name }}</h2>
        <div>
          <FaqList :items="topic.items" />
          <div v-if="clips[topic.id] && !query" class="clips">
            <VideoSlot v-for="id in clips[topic.id]" :id="id" :key="id" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section on-wood">
    <div class="wrap ask">
      <h2>¿No está aquí?</h2>
      <div class="row">
        <Btn to="/contacto">Escríbenos</Btn>
        <Btn
          v-if="contact.whatsapp"
          variant="quiet"
          :href="whatsappUrl('Hola, tengo una duda.')"
          >WhatsApp</Btn
        >
        <a v-if="contact.phone" class="link" :href="phoneUrl()">{{
          contact.phone
        }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding: clamp(2.5rem, 7vw, 6rem) 0;
  & .stack {
    gap: 1.6rem;
  }
}
.search {
  width: min(100%, 640px);
  & input {
    min-height: 64px;
    font-size: 1.2rem;
  }
}
a.chip {
  text-decoration: none;
}
.topic + .topic {
  margin-top: clamp(3.5rem, 8vw, 7rem);
}
.topic h2 {
  font-size: clamp(2.1rem, 4vw, 3.2rem);
}
.clips {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1.5rem;
  margin-top: 2.25rem;
}
.none {
  font-size: 1.3rem;
}
.ask {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}
</style>
