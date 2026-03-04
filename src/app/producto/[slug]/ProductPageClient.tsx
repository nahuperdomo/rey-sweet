"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingCart, Check, MessageCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategoryGradient, getWhatsAppLinkForProduct } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

function RelatedCard({ product }: { product: Product }) {
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setJustAdded(true);
    addToast({
      type: "success",
      message: `${product.name} agregado al carrito`,
      action: { label: "Ver carrito", onClick: toggleDrawer },
    });
    setTimeout(() => setJustAdded(false), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group"
    >
      <Link href={`/producto/${product.slug}`}>
        <div
          className={`relative aspect-square bg-gradient-to-br ${getCategoryGradient(product.category)} flex items-center justify-center`}
        >
          <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform duration-300">
            {product.categoryEmoji}
          </span>
        </div>
      </Link>
      <div className="p-3">
        <Link href={`/producto/${product.slug}`}>
          <h4 className="font-display text-sm font-semibold text-chocolate leading-tight line-clamp-2 mb-2">
            {product.name}
          </h4>
        </Link>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold text-primary">$U {product.price}</span>
          <motion.button
            onClick={handleAdd}
            animate={justAdded ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.2 }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              justAdded ? "bg-whatsapp text-white" : "bg-primary/10 text-primary hover:bg-primary/20"
            }`}
            aria-label={`Agregar ${product.name}`}
          >
            {justAdded ? <Check size={16} /> : <ShoppingCart size={16} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductPageClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = () => {
    addItem(product, quantity);
    setJustAdded(true);
    addToast({
      type: "success",
      message: `${quantity}× ${product.name} agregado al carrito`,
      action: { label: "Ver carrito", onClick: toggleDrawer },
    });
    setTimeout(() => setJustAdded(false), 800);
  };

  const categoryDescription: Record<string, string> = {
    "pop-candy": "Delicioso pop candy artesanal de Rey Sweet. Ideal para fiestas, eventos y para compartir.",
    gomitas: "Gomitas de calidad premium. Suaves, sabrosas y perfectas para cualquier momento.",
    chocolates: "Chocolates seleccionados para los paladares más exigentes.",
    alfajores: "Alfajores Babilonia, el sabor clásico que nunca falla.",
    juguetes: "Juguetes divertidos y de calidad para todas las edades.",
    "juguetes-2": "Más juguetes increíbles para regalar o coleccionar.",
    peliculas: "Merchandise oficial de tus películas favoritas. Coleccionables únicos.",
  };

  const description = product.description || categoryDescription[product.category] || "Producto de Rey Sweet.";

  return (
    <div className="min-h-screen bg-candy-bg">
      {/* Top bar */}
      <div className="container-custom section-padding !py-0 pt-20 md:pt-24">
        <div className="flex items-center justify-between py-4 border-b border-chocolate/10">
          <Link
            href="/#productos-estrella"
            className="flex items-center gap-1.5 font-body text-sm text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft size={16} />
            Volver
          </Link>

          {/* Breadcrumbs */}
          <nav className="hidden sm:flex items-center gap-1.5 font-body text-xs text-chocolate-light">
            <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
            <span>/</span>
            <span>{product.categoryLabel}</span>
            <span>/</span>
            <span className="text-chocolate font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product */}
      <div className="container-custom section-padding">
        <div className="flex flex-col md:flex-row gap-8 md:gap-14 max-w-5xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0 md:w-[45%]"
          >
            <div
              className={`aspect-square rounded-2xl bg-gradient-to-br ${getCategoryGradient(product.category)} flex items-center justify-center`}
            >
              <span className="text-8xl md:text-[10rem]">{product.categoryEmoji}</span>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 flex flex-col"
          >
            {/* Category badge */}
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-display text-xs font-semibold px-3 py-1.5 rounded-full w-fit mb-3">
              {product.categoryEmoji} {product.categoryLabel}
            </span>

            <h1 className="font-display text-2xl md:text-3xl font-bold text-chocolate mb-3">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-4">
              <span className="font-body text-sm text-chocolate-light">$U </span>
              <span className="font-display text-4xl md:text-5xl font-bold text-primary">
                {product.price}
              </span>
            </div>

            {/* Badge */}
            {product.badge && (
              <span className="inline-flex items-center gap-1 bg-secondary/15 text-chocolate font-display text-xs font-semibold px-3 py-1.5 rounded-full w-fit mb-4">
                {product.badge.emoji} {product.badge.text}
              </span>
            )}

            {/* Description */}
            <p className="font-body text-sm text-chocolate-light leading-relaxed mb-6">
              {description}
            </p>

            {/* Quantity selector */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-body text-sm text-chocolate-light">Cantidad:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-full border border-chocolate/15 flex items-center justify-center hover:bg-chocolate/5 transition-colors disabled:opacity-30"
                >
                  <Minus size={16} />
                </button>
                <span className="font-display text-lg font-bold text-chocolate w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-full border border-chocolate/15 flex items-center justify-center hover:bg-chocolate/5 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <motion.button
                onClick={handleAddToCart}
                animate={justAdded ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.2 }}
                className={`flex items-center justify-center gap-2 w-full font-display font-semibold text-base py-3.5 rounded-full transition-colors ${
                  justAdded
                    ? "bg-whatsapp text-white"
                    : "bg-primary hover:bg-primary-dark text-white"
                }`}
              >
                {justAdded ? <Check size={18} /> : <ShoppingCart size={18} />}
                {justAdded ? "¡Agregado al carrito!" : "Agregar al carrito 🛒"}
              </motion.button>

              <a
                href={getWhatsAppLinkForProduct(product, quantity)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-base py-3.5 rounded-full transition-colors"
              >
                <MessageCircle size={18} />
                Pedir directo 💬 WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="container-custom section-padding border-t border-chocolate/10">
          <h2 className="font-display text-xl md:text-2xl font-bold text-chocolate mb-6">
            También te puede interesar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {related.map((p) => (
              <RelatedCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
