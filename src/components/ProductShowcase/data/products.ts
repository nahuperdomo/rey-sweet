// Re-export from centralized data source
export type { Product, CategoryId as Category } from "@/data/products";
export {
  products,
  categories,
  getHeroProducts,
  getFeaturedProducts,
  getWhatsAppLinkForProduct as getWhatsAppLink,
  getCategoryGradient,
} from "@/data/products";

// Backwards-compatible exports for ProductShowcase components
import { getHeroProducts, getFeaturedProducts, categories as allCategories } from "@/data/products";
// Types re-exported on line 2

export const heroProducts = getHeroProducts();
export const featuredProducts = getFeaturedProducts().filter((p) => !p.heroRanking);

export const categoryGradients: Record<string, string> = Object.fromEntries(
  allCategories.map((c) => [c.id, c.gradient])
);

export const categoryLabels: Record<string, { label: string; emoji: string }> = Object.fromEntries(
  allCategories.map((c) => [c.id, { label: c.label, emoji: c.emoji }])
);
