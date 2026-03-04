export type CategoryId =
  | "pop-candy"
  | "gomitas"
  | "chocolates"
  | "alfajores"
  | "juguetes"
  | "juguetes-2"
  | "peliculas";

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  gradient: string;
}

export interface ProductBadge {
  text: string;
  emoji: string;
  color: "red" | "yellow" | "purple" | "green";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: CategoryId;
  categoryLabel: string;
  categoryEmoji: string;
  badge?: ProductBadge;
  description?: string;
  featured: boolean;
  heroRanking?: number;
}

export const categories: Category[] = [
  { id: "pop-candy", label: "Pop Candy Dulce", emoji: "🍿", gradient: "from-red-500 to-yellow-400" },
  { id: "gomitas", label: "Gomitas", emoji: "🍬", gradient: "from-emerald-400 to-yellow-400" },
  { id: "chocolates", label: "Chocolates", emoji: "🍫", gradient: "from-amber-800 to-amber-500" },
  { id: "alfajores", label: "Alfajores Babilonia", emoji: "🥮", gradient: "from-orange-400 to-yellow-300" },
  { id: "juguetes", label: "Juguetes", emoji: "🧸", gradient: "from-violet-500 to-pink-400" },
  { id: "juguetes-2", label: "Más Juguetes", emoji: "🎮", gradient: "from-pink-500 to-violet-400" },
  { id: "peliculas", label: "Películas", emoji: "🎬", gradient: "from-slate-800 to-red-500" },
];

export const products: Product[] = [
  {
    id: "balde-pop-grande",
    slug: "balde-pop-grande",
    name: "Balde de Pop Grande",
    price: 220,
    category: "pop-candy",
    categoryLabel: "Pop Candy Dulce",
    categoryEmoji: "🍿",
    badge: { text: "Popular", emoji: "🔥", color: "red" },
    description: "El clásico que todos piden. Perfecto para fiestas, eventos y para compartir.",
    featured: true,
    heroRanking: 1,
  },
  {
    id: "casco-star-wars",
    slug: "casco-alcancia-star-wars",
    name: "Casco Alcancía Star Wars",
    price: 450,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    badge: { text: "Premium", emoji: "💎", color: "purple" },
    description: "La alcancía que todo fan necesita. Coleccionable imperdible de Star Wars.",
    featured: true,
    heroRanking: 2,
  },
  {
    id: "combo-soul",
    slug: "combo-soul-vaso-tambor",
    name: "Combo Soul Vaso + Tambor",
    price: 330,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    badge: { text: "Combo", emoji: "⭐", color: "yellow" },
    description: "El combo más pedido. Vaso + tambor temático de Soul.",
    featured: true,
    heroRanking: 3,
  },
  {
    id: "balde-pop-mediano",
    slug: "balde-pop-mediano",
    name: "Balde de Pop Mediano",
    price: 195,
    category: "pop-candy",
    categoryLabel: "Pop Candy Dulce",
    categoryEmoji: "🍿",
    badge: { text: "Popular", emoji: "⭐", color: "yellow" },
    featured: true,
  },
  {
    id: "bolsa-pop",
    slug: "bolsa-pop-rey-sweet",
    name: "Bolsa de Pop Rey Sweet",
    price: 155,
    category: "pop-candy",
    categoryLabel: "Pop Candy Dulce",
    categoryEmoji: "🍿",
    featured: true,
  },
  {
    id: "bolsa-gift",
    slug: "bolsa-gift-rey-sweet",
    name: "Bolsa Gift Rey Sweet",
    price: 22,
    category: "pop-candy",
    categoryLabel: "Pop Candy Dulce",
    categoryEmoji: "🍿",
    badge: { text: "Económico", emoji: "💰", color: "green" },
    featured: true,
  },
  {
    id: "vaso-frozen-anna",
    slug: "vaso-frozen-anna",
    name: "Vaso Frozen Anna c/Sorbete",
    price: 230,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    badge: { text: "Temático", emoji: "🎬", color: "purple" },
    featured: true,
  },
  {
    id: "vaso-frozen-elsa",
    slug: "vaso-frozen-elsa",
    name: "Vaso Frozen Elsa c/Sorbete",
    price: 230,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    badge: { text: "Temático", emoji: "🎬", color: "purple" },
    featured: true,
  },
  {
    id: "llavero-rapido-furioso",
    slug: "llavero-rapido-furioso",
    name: "Llavero Rápido y Furioso",
    price: 120,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    badge: { text: "Fan favorite", emoji: "🔥", color: "red" },
    featured: true,
  },
  {
    id: "caja-metal-rapido-furioso",
    slug: "caja-metal-rapido-furioso",
    name: "Caja Metal Rápido y Furioso",
    price: 380,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    featured: true,
  },
  {
    id: "vaso-it",
    slug: "vaso-payaso-it",
    name: "Vaso Payaso IT c/Sorbete",
    price: 230,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    featured: false,
  },
  {
    id: "vaso-unidos",
    slug: "vaso-unidos-termo",
    name: "Vaso Unidos Termo c/Personaje",
    price: 270,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    featured: false,
  },
  {
    id: "soporte-brochette",
    slug: "soporte-brochette",
    name: "Soporte de Brochette",
    price: 370,
    category: "pop-candy",
    categoryLabel: "Pop Candy Dulce",
    categoryEmoji: "🍿",
    badge: { text: "Para negocio", emoji: "🏪", color: "yellow" },
    featured: false,
  },
  {
    id: "llavero-trolls",
    slug: "llavero-trolls",
    name: "Llavero Trolls",
    price: 120,
    category: "juguetes",
    categoryLabel: "Juguetes",
    categoryEmoji: "🧸",
    featured: false,
  },
  {
    id: "vaso-increibles",
    slug: "vaso-los-increibles",
    name: "Vaso Los Increíbles",
    price: 230,
    category: "peliculas",
    categoryLabel: "Películas",
    categoryEmoji: "🎬",
    featured: false,
  },
  {
    id: "gomi-fresa",
    slug: "gomi-dulce-beso-fresa",
    name: "Gomi Dulce Beso Fresa 200g",
    price: 85,
    category: "gomitas",
    categoryLabel: "Gomitas",
    categoryEmoji: "🍬",
    featured: false,
  },
  {
    id: "gomi-banana",
    slug: "gomi-dulce-bananita",
    name: "Gomi Dulce Bananita 200g",
    price: 85,
    category: "gomitas",
    categoryLabel: "Gomitas",
    categoryEmoji: "🍬",
    featured: false,
  },
];

// --- Utilities ---

export function getWhatsAppLinkForProduct(product: Product, quantity = 1): string {
  const msg = encodeURIComponent(
    `Hola Rey Sweet! 👋 Me interesa: ${quantity > 1 ? `${quantity}× ` : ""}${product.name} ($U ${product.price}) 🍭`
  );
  return `https://api.whatsapp.com/send?phone=59892742097&text=${msg}`;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export function getWhatsAppLinkForCart(items: CartItem[], deliveryMethod: "envio" | "retiro"): string {
  const lines = items.map(
    (i) => `• ${i.quantity}× ${i.product.name} — $U ${i.product.price * i.quantity}`
  );
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const delivery = deliveryMethod === "envio" ? "🚚 Envío a domicilio" : "🏪 Retiro en local";

  const msg = [
    "Hola Rey Sweet! 👋 Quiero hacer un pedido:",
    "",
    ...lines,
    "",
    `🧾 Total: $U ${total.toLocaleString("es-UY")}`,
    "",
    `📍 ${delivery}`,
    "",
    "¡Gracias! 🍭",
  ].join("\n");

  return `https://api.whatsapp.com/send?phone=59892742097&text=${encodeURIComponent(msg)}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(cat: CategoryId): Product[] {
  return products.filter((p) => p.category === cat);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getHeroProducts(): Product[] {
  return products
    .filter((p) => p.heroRanking != null)
    .sort((a, b) => (a.heroRanking ?? 99) - (b.heroRanking ?? 99));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function getCategoryGradient(categoryId: CategoryId): string {
  return categories.find((c) => c.id === categoryId)?.gradient ?? "from-gray-400 to-gray-300";
}
