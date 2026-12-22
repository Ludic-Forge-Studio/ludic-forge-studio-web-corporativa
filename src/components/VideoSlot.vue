<script setup lang="ts">
import { Play } from "lucide-vue-next";
import { computed, ref } from "vue";
import { videos, youtubeId, type VideoId } from "../data/videos";
// El reproductor de YouTube solo se carga al pulsar: ni cookies ni peso antes.
const props = defineProps<{ id: VideoId }>();
const video = computed(() => videos[props.id]);
const code = computed(() => youtubeId(video.value.youtube));
const playing = ref(false);
</script>

<template>
  <figure class="video">
    <div class="screen">
      <iframe
        v-if="code && playing"
        :src="`https://www.youtube-nocookie.com/embed/${code}?autoplay=1&rel=0`"
        :title="video.title"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      ></iframe>
      <button v-else-if="code" type="button" @click="playing = true">
        <img
          :src="`https://i.ytimg.com/vi/${code}/hqdefault.jpg`"
          alt=""
          loading="lazy"
        />
        <i><Play :size="30" aria-hidden="true" /></i>
        <span class="sr">Ver el vídeo: {{ video.title }}</span>
      </button>
      <div v-else class="empty">
        <i><Play :size="30" aria-hidden="true" /></i>
        <p><span>Vídeo por poner</span>{{ video.brief }}</p>
      </div>
    </div>
    <figcaption>{{ video.title }}</figcaption>
  </figure>
</template>

<style scoped>
.screen {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: 6px;
  background: #14110f;
}
iframe,
button,
.empty {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
i {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  translate: -50% -50%;
  border-radius: 10px;
  background: var(--amber);
  color: var(--carbon);
  box-shadow:
    inset 0 -3px 0 rgb(66 32 8 / 0.32),
    0 12px 20px -8px rgb(0 0 0 / 0.8);
  transition: translate 320ms var(--ease);
}
button:hover i {
  translate: -50% calc(-50% - 5px);
}
.empty {
  background: #2a211a var(--grain);
  color: var(--parch);
  & i {
    top: 38%;
    background: #54412f;
    color: var(--wood-hi);
  }
  & p {
    position: absolute;
    inset: auto 1.2rem 1rem;
    max-width: none;
    color: inherit;
    font-size: 0.95rem;
    line-height: 1.35;
    text-align: center;
  }
  & span {
    display: block;
    font-weight: 650;
  }
}
figcaption {
  margin-top: 0.8rem;
  font-family: var(--display);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.1;
  color: var(--ink);
}
</style>
