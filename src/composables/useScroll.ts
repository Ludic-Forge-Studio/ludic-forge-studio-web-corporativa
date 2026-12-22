import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

export const prefersReducedMotion = () =>
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));
/** Pasa `value` del tramo [from, to] a 0–1. */
export const span = (value: number, from: number, to: number) =>
  clamp((value - from) / (to - from));
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

/**
 * Avance del scroll sobre un elemento, de 0 a 1 y suavizado.
 * - pin: el elemento es más alto que la pantalla y lleva dentro una escena fija.
 * - view: de asomar por abajo a tener el centro en mitad de la pantalla.
 * Con «reducir movimiento» se queda en `still`.
 */
export function useScroll(
  target: Ref<HTMLElement | undefined>,
  { mode = "pin", still = 1 }: { mode?: "pin" | "view"; still?: number } = {},
) {
  const progress = ref(prefersReducedMotion() ? still : 0);
  let frame = 0;
  let observer: IntersectionObserver | undefined;

  function measure() {
    const box = target.value!.getBoundingClientRect();
    const height = innerHeight;
    if (mode === "pin")
      return box.height <= height ? 0 : clamp(-box.top / (box.height - height));
    return clamp(
      (height - box.top) / (height / 2 + Math.min(box.height / 2, height / 2)),
    );
  }
  function tick() {
    const goal = measure();
    const next = progress.value + (goal - progress.value) * 0.18;
    progress.value = Math.abs(goal - next) < 0.0006 ? goal : next;
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  onMounted(() => {
    if (!target.value || prefersReducedMotion()) return;
    progress.value = measure();
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !frame) tick();
        else if (!entry.isIntersecting) {
          stop();
          progress.value = measure();
        }
      },
      { rootMargin: "80px" },
    );
    observer.observe(target.value);
  });
  onBeforeUnmount(() => {
    stop();
    observer?.disconnect();
  });
  return progress;
}
