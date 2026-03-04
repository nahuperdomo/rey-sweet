"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import { getCategoryGradient, getWhatsAppLinkForProduct } from "@/data/products";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

export default function CatalogCard({ product: p, view }: { product: Product; view: "grid" | "list" }) {
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(p);
    setJustAdded(true);
    addToast({
      type: "success",
      message: `${p.name} agregado al carrito`,
      action: { label: "Ver carrito", onClick: toggleDrawer },
    });
    setTimeout(() => setJustAdded(false), 800);
  };

  if (view === "list") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex items-center gap-4 bg-white rounded-xl p-3 shadow-card hover:shadow-card-hover transition-shadow"
      >
        <Link href={`/producto/${p.slug}`} className="flex-shrink-0">
          <div
            className={`w-20 h-20 rounded-xl bg-gradient-to-br ${getCategoryGradient(p.category)} flex items-center justify-center`}
          >
            <span className="text-3xl">{p.categoryEmoji}</span>
          </div>
        </Link>
        <div className="flex-1 min-w-0">
          <Link href={`/producto/${p.slug}`}>
            <h4 className="font-display text-sm font-semibold text-chocolate leading-tight truncate">
              {p.name}
            </h4>
          </Link>
          <span className="font-body text-xs text-chocolate-light">
            {p.categoryEmoji} {p.categoryLabel}
          </span>
        </div>
        <span className="font-display text-lg font-bold text-primary flex-shrink-0">$U {p.price}</span>
        <motion.button
          onClick={handleAdd}
          animate={justAdded ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.2 }}
          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
            justAdded ? "bg-whatsapp text-white" : "bg-primary/10 text-primary hover:bg-primary/20"
          }`}
          aria-label={`Agregar ${p.name}`}
        >
          {justAdded ? <Check size={16} /> : <ShoppingCart size={16} />}
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={springBouncy}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group flex flex-col"
    >
      <Link href={`/producto/${p.slug}`}>
        <div
          className={`relative aspect-square bg-gradient-to-br ${getCategoryGradient(p.category)} flex items-center justify-center overflow-hidden`}
        >
          <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform duration-300">
            {p.categoryEmoji}
          </span>
          {p.badge && (
            <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-chocolate font-display text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
              {p.badge.emoji} {p.badge.text}
            </span>
          )}
        </div>
      </Link>

      {/* Add to cart button on image */}
      <motion.button
        onClick={handleAdd}
        animate={justAdded ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.2 }}
        className={`absolute bottom-2 right-2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors ${
          justAdded ? "bg-whatsapp text-white" : "bg-white text-primary hover:scale-110"
        }`}
        aria-label={`Agregar ${p.name}`}
      >
        {justAdded ? <Check size={18} /> : <ShoppingCart size={18} />}
      </motion.button>

      <div className="p-3 md:p-4 flex flex-col flex-1">
        <Link href={`/producto/${p.slug}`}>
          <h4 className="font-display text-sm md:text-base font-semibold text-chocolate mb-1 leading-tight line-clamp-2">
            {p.name}
          </h4>
        </Link>
        <span className="font-body text-[10px] text-chocolate-light mb-2">
          {p.categoryEmoji} {p.categoryLabel}
        </span>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-display text-xl font-bold text-primary">$U {p.price}</span>
          <a
            href={getWhatsAppLinkForProduct(p)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-whatsapp hover:text-green-600 font-display text-xs font-semibold transition-colors"
          >
            <MessageCircle size={14} />
            Pedir
          </a>
        </div>
      </div>
    </motion.div>
  );
}
