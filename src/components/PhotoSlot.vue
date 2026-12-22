<script setup lang="ts">
import { Camera } from "lucide-vue-next";
import { computed } from "vue";
import { photos, type PhotoId } from "../data/photos";
const props = withDefaults(defineProps<{ id: PhotoId; ratio?: string }>(), {
  ratio: "4 / 3",
});
const photo = computed(() => photos[props.id]);
</script>

<template>
  <figure
    class="slot"
    :class="{ todo: !photo.src }"
    :style="{ aspectRatio: ratio }"
  >
    <img v-if="photo.src" :src="photo.src" :alt="photo.alt" loading="lazy" />
    <div v-else class="empty">
      <Camera :size="26" aria-hidden="true" />
      <p><span>Foto por hacer</span>{{ photo.brief }}</p>
    </div>
  </figure>
</template>

<style scoped>
.slot {
  overflow: hidden;
  border-radius: 6px;
  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
@media (width <= 900px) {
  /* Un hueco vacío no se come la pantalla entera */
  .todo {
    width: 100%;
    max-height: 46svh;
  }
}
.empty {
  --c: rgb(229 222 210 / 0.6);
  display: flex;
  flex-direction: column;
  justify-content: var(--slot-at, flex-end);
  gap: 0.7rem;
  height: 100%;
  padding: clamp(1.2rem, 2.6vw, 2rem);
  color: var(--parch);
  /* Esquinas de encuadre, como en el visor de una cámara */
  background:
    linear-gradient(var(--c), var(--c)) 14px 14px / 26px 2px,
    linear-gradient(var(--c), var(--c)) 14px 14px / 2px 26px,
    linear-gradient(var(--c), var(--c)) right 14px top 14px / 26px 2px,
    linear-gradient(var(--c), var(--c)) right 14px top 14px / 2px 26px,
    linear-gradient(var(--c), var(--c)) left 14px bottom 14px / 26px 2px,
    linear-gradient(var(--c), var(--c)) left 14px bottom 14px / 2px 26px,
    linear-gradient(var(--c), var(--c)) right 14px bottom 14px / 26px 2px,
    linear-gradient(var(--c), var(--c)) right 14px bottom 14px / 2px 26px,
    var(--grain),
    #4a3a2d;
  background-repeat:
    no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat,
    no-repeat, repeat, repeat;
  & p {
    max-width: 30ch;
    color: inherit;
    line-height: 1.4;
  }
  & span {
    display: block;
    font-weight: 650;
  }
}
</style>
