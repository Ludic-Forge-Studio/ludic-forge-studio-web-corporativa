// Ajustes de la tienda y datos de contacto. Lo que esté vacío no se enseña.

/** Con VITE_STORE_OPEN=1 la web pasa de «Avísame» a vender. */
export const storeOpen = import.meta.env.VITE_STORE_OPEN === "1";
export const siteUrl =
  import.meta.env.VITE_SITE_URL || "https://ludicforgestudio.com";
/** Dirección que recibe los formularios por POST en JSON. */
export const leadsUrl: string = import.meta.env.VITE_LEADS_URL || "";

export const contact = {
  /** Solo cifras y con prefijo: 34600000000 */
  whatsapp: "",
  /** Tal y como se lee: 600 00 00 00 */
  phone: "",
  email: "",
  place: "Benilloba, Alicante",
  instagram: "",
  tiktok: "",
  youtube: "",
};

export const whatsappUrl = (text: string) =>
  contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
    : "";
export const phoneUrl = () =>
  contact.phone ? `tel:+34${contact.phone.replace(/\D/g, "")}` : "";

/** Semanas de fabricación. Rellenar al abrir la venta. */
export const leadTime = "";
