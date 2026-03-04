"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ShoppingCart, Check } from "lucide-react";
import CategoryFilter from "./CategoryFilter";
import {
  featuredProducts,
  categoryGradients,
  getWhatsAppLink,
} from "./data/products";
import type { Product, Category } from "./data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

function getViewCount(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
  return 8 + (Math.abs(hash) % 25);
}

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

function GridCard({ product: p }: { product: Product }) {
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(p);
    setJustAdded(true);
    addToast({
      type: "success",
      message: `${p.name} agregado al carrito`,
      action: { label: "Ver carrito", onClick: toggleDrawer },
    });
    setTimeout(() => setJustAdded(false), 800);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={springBouncy}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 group flex flex-col"
    >
      {/* Image */}
      <div
        className={`relative aspect-square bg-gradient-to-br ${categoryGradients[p.category]} flex items-center justify-center overflow-hidden`}
      >
        <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform duration-400">
          {p.categoryEmoji}
        </span>

        {/* Badge */}
        {p.badge && (
          <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-chocolate font-display text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            {p.badge.emoji} {p.badge.text}
          </span>
        )}

        {/* Add to cart circular button */}
        <motion.button
          onClick={handleAddToCart}
          animate={justAdded ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.2 }}
          className={`absolute bottom-2 right-2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors duration-200 ${
            justAdded
              ? "bg-whatsapp text-white"
              : "bg-white text-primary hover:scale-110"
          }`}
          aria-label={`Agregar ${p.name} al carrito`}
        >
          {justAdded ? <Check size={18} /> : <ShoppingCart size={18} />}
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-3 md:p-4 flex flex-col flex-1">
        <h4 className="font-display text-sm md:text-base font-semibold text-chocolate mb-1 leading-tight line-clamp-2">
          {p.name}
        </h4>
        {p.badge && (
          <p className="font-body text-[10px] text-primary/60 flex items-center gap-1 mb-1">
            <span className="w-1 h-1 bg-primary rounded-full animate-pulse" />
            {getViewCount(p.id)} personas lo vieron
          </p>
        )}

        <div className="mt-auto">
          {/* Price */}
          <div className="mb-3">
            <span className="font-body text-xs text-chocolate-light">$U </span>
            <span className="font-display text-xl md:text-2xl font-bold text-primary">
              {p.price}
            </span>
          </div>

          {/* CTA */}
          <a
            href={getWhatsAppLink(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full bg-whatsapp hover:bg-green-600 text-white font-display text-xs md:text-sm font-semibold py-2.5 rounded-full transition-colors duration-200"
          >
            <MessageCircle size={14} />
            Pedir 💬
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedGrid() {
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  const availableCategories = useMemo(() => {
    const cats = new Set(featuredProducts.map((p) => p.category));
    return Array.from(cats) as Category[];
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? featuredProducts
        : featuredProducts.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <div>
      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="font-display text-2xl-fluid font-bold text-chocolate mb-6 text-center md:text-left"
      >
        ⭐ Productos destacados
      </motion.h3>

      {/* Category filter */}
      <div className="mb-8">
        <CategoryFilter
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          availableCategories={availableCategories}
        />
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <GridCard key={p.id} product={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
