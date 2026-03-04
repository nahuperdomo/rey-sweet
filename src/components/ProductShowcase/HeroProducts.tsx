"use client";

import { motion, useInView } from "framer-motion";
import { MessageCircle, ShoppingCart, Check } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import { heroProducts, categoryGradients, getWhatsAppLink } from "./data/products";
import type { Product } from "./data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

// Stable pseudo-random view count based on product id (FOMO)
function getViewCount(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
  return 8 + (Math.abs(hash) % 25); // 8-32 range
}

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: springBouncy },
};

// Counter animation hook
function useCountUp(target: number, inView: boolean, duration = 1000) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, target, duration]);

  return count;
}

function HeroCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const animatedPrice = useCountUp(product.price, isInView);
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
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
    <div
      ref={ref}
      className="flex-shrink-0 w-[85vw] max-w-[380px] md:w-auto md:max-w-none md:flex-1 snap-item"
    >
      <motion.div
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-black/[0.04] group h-full flex flex-col"
      >
        {/* Image area — 60% */}
        <div
          className={`relative aspect-[4/3] bg-gradient-to-br ${categoryGradients[product.category]} flex items-center justify-center overflow-hidden`}
        >
          <span className="text-7xl md:text-8xl group-hover:scale-110 transition-transform duration-500">
            {product.categoryEmoji}
          </span>

          {/* Ranking badge */}
          {product.badge && (
            <motion.span
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: 0.3 + index * 0.2, type: "spring", stiffness: 200, damping: 10 }}
              className="absolute top-3 left-3 bg-primary text-white font-display text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1"
            >
              {product.badge.emoji} {product.badge.text}
            </motion.span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 flex flex-col flex-1">
          <h3 className="font-display text-xl md:text-2xl font-bold text-chocolate mb-1">
            {product.name}
          </h3>
          {/* FOMO indicator */}
          <p className="font-body text-[11px] text-primary/70 mb-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            {getViewCount(product.id)} personas lo vieron hoy
          </p>
          {product.description && (
            <p className="font-body text-sm text-chocolate-light leading-relaxed mb-4">
              {product.description}
            </p>
          )}

          <div className="mt-auto">
            {/* Price — HUGE */}
            <div className="mb-4">
              <span className="font-body text-sm text-chocolate-light">$U </span>
              <span className="font-display text-4xl md:text-5xl font-bold text-primary">
                {animatedPrice}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2.5">
              <a
                href={getWhatsAppLink(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-display font-semibold py-3.5 rounded-full transition-colors duration-200 text-base"
              >
                <MessageCircle size={18} />
                Pedir por WhatsApp 💬
              </a>
              <motion.button
                onClick={handleAddToCart}
                animate={justAdded ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.2 }}
                className={`flex items-center justify-center gap-2 w-full border-2 font-display font-semibold py-3 rounded-full transition-colors duration-200 text-sm ${
                  justAdded
                    ? "border-whatsapp text-whatsapp bg-whatsapp/5"
                    : "border-primary/30 text-primary hover:border-primary hover:bg-primary/5"
                }`}
              >
                {justAdded ? <Check size={16} /> : <ShoppingCart size={16} />}
                {justAdded ? "¡Agregado!" : "Agregar al carrito 🛒"}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function HeroProducts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.firstElementChild?.clientWidth || 1;
    const gap = 16;
    const index = Math.round(scrollLeft / (cardWidth + gap));
    setActiveIndex(Math.min(index, heroProducts.length - 1));
  }, []);

  return (
    <div>
      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="font-display text-2xl-fluid font-bold text-chocolate mb-8 text-center md:text-left"
      >
        🔥 Lo más vendido
      </motion.h3>

      {/* Mobile: carousel */}
      <div className="md:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-container pb-4 -mx-4 px-4"
        >
          {heroProducts.map((p, i) => (
            <HeroCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-4">
          {heroProducts.map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                i === activeIndex ? "bg-primary" : "bg-chocolate/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8"
      >
        {heroProducts.map((p, i) => (
          <motion.div key={p.id} variants={cardVariants}>
            <HeroCard product={p} index={i} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
