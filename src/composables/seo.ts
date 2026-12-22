import { onScopeDispose, watchEffect } from "vue";
import { priceText, productPath, type Product } from "../data/catalog";
import type { Faq } from "../data/faqs";
import { siteUrl, storeOpen } from "../data/site";

const absolute = (path: string) => new URL(path, siteUrl).href;
const setMeta = (selector: string, value: string, attribute = "content") =>
  document.querySelector(selector)?.setAttribute(attribute, value);

export interface PageMeta {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
}
export function setPageMeta(path: string, page: PageMeta) {
  const title = `${page.title} · LudicForge Studio`;
  document.title = title;
  setMeta("[name=description]", page.description);
  setMeta("[name=robots]", page.noindex ? "noindex, follow" : "index, follow");
  setMeta('[property="og:title"]', title);
  setMeta('[property="og:description"]', page.description);
  setMeta('[property="og:url"]', absolute(path));
  setMeta('[property="og:image"]', absolute(page.image ?? "/images/hero.jpg"));
  setMeta("[rel=canonical]", absolute(path), "href");
}

/** Datos estructurados de la página. Se quitan al salir de ella. */
export function useJsonLd(build: () => object | object[] | undefined) {
  const node = document.createElement("script");
  node.type = "application/ld+json";
  document.head.append(node);
  watchEffect(() => {
    const data = build();
    node.textContent = data ? JSON.stringify(data) : "";
  });
  onScopeDispose(() => node.remove());
}

export const faqLd = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
export const breadcrumbLd = (trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});
// Sin oferta hasta que se pueda comprar: Google pide precio y disponibilidad
// reales.
export const productLd = (product: Product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${product.name} LudicForge`,
  description: product.description,
  image: absolute(product.image.src),
  url: absolute(productPath(product)),
  brand: { "@type": "Brand", name: "LudicForge Studio" },
  material: "Contrachapado de abedul",
  ...(storeOpen && product.rangeCents[0] === product.rangeCents[1]
    ? {
        offers: {
          "@type": "Offer",
          priceCurrency: "EUR",
          price: (product.rangeCents[0] / 100).toFixed(2),
          availability: "https://schema.org/PreOrder",
          url: absolute(productPath(product)),
        },
      }
    : {}),
});
export const productMeta = (product: Product): PageMeta => ({
  title:
    product.category === "mesas"
      ? `${product.name}, mesa de juego de ${product.size.toLowerCase()}`
      : product.name,
  description: `${product.description} ${priceText(product.rangeCents)}.`,
  image: product.image.src,
});
