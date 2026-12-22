import { ref } from "vue";
import { leadsUrl } from "../data/site";

export type LeadKind =
  "aviso" | "consulta" | "pedido" | "a-medida" | "club" | "lista";

/** «offline»: no hay dónde mandarlo, y se dice. */
export type LeadState = "idle" | "sending" | "sent" | "error" | "offline";

export function useLead() {
  const state = ref<LeadState>("idle");
  async function send(kind: LeadKind, fields: Record<string, string>) {
    if (!leadsUrl) {
      state.value = "offline";
      return;
    }
    state.value = "sending";
    try {
      const response = await fetch(leadsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          tipo: kind,
          ...fields,
          pagina: location.pathname,
        }),
      });
      state.value = response.ok ? "sent" : "error";
    } catch {
      state.value = "error";
    }
  }
  return { state, send };
}

export const leadText = (fields: Record<string, string>) =>
  Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
