import { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProductBySlug, getRelatedProducts, categories } from "@/data/products";
import ProductPageClient from "./ProductPageClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Producto no encontrado | Rey Sweet" };

  const cat = categories.find((c) => c.id === product.category);
  return {
    title: `${product.name} — $U ${product.price} | Rey Sweet`,
    description: `${product.name}${product.description ? ". " + product.description : ""}. $U ${product.price}. Comprá en Rey Sweet, tu tienda de golosinas y juguetes en San José, Uruguay. Pedí por WhatsApp.`,
    openGraph: {
      title: `${product.name} — $U ${product.price}`,
      description: "Comprá en Rey Sweet — lo más dulce para vos 🍭",
      type: "website",
      locale: "es_UY",
      siteName: "Rey Sweet",
    },
    keywords: [product.name, cat?.label ?? "", "Rey Sweet", "San José", "Uruguay"],
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return <ProductPageClient product={product} related={related} />;
}
