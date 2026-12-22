// Solo datos reales y con permiso. Mientras estén vacías, la web lo dice y
// busca a los primeros.

export interface Review {
  name: string;
  city: string;
  /** Slug del producto. */
  product: string;
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** AAAA-MM */
  date: string;
  photo?: string;
}
export const reviews: Review[] = [];
export const hasReviews = (slug: string) =>
  reviews.some((review) => review.product === slug);

export interface Partner {
  name: string;
  city: string;
  url: string;
  /** Tiene una mesa montada que se puede probar. */
  demo: boolean;
}
export const partners: Partner[] = [];
