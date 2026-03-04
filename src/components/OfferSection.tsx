"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { products, getCategoryGradient } from "@/data/products";

// --- Offer config (easy to change) ---
const currentOffer = {
  productId: "casco-star-wars",
  originalPrice: 450,
  offerPrice: 380,
  discount: 15,
  endsAt: "2026-03-15T23:59:59",
};

const offerProduct = products.find((p) => p.id === currentOffer.productId)!;

function useCountdown(endDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    const calc = () => {
      const diff = new Date(endDate).getTime() - Date.now();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        expired: false,
      };
    };
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [endDate]);

  return timeLeft;
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const prev = useRef(value);
  const changed = prev.current !== value;
  prev.current = value;

  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={changed ? { rotateX: -90, opacity: 0 } : false}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white/10 backdrop-blur-sm rounded-xl w-14 h-16 md:w-20 md:h-24 flex items-center justify-center"
      >
        <span className="font-display text-2xl md:text-4xl font-bold text-white">
          {String(value).padStart(2, "0")}
        </span>
      </motion.div>
      <span className="font-body text-[10px] md:text-xs text-white/60 mt-1.5 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function OfferSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const countdown = useCountdown(currentOffer.endsAt);
  const { addItem, toggleDrawer } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({ ...offerProduct, price: currentOffer.offerPrice });
    setJustAdded(true);
    addToast({
      type: "success",
      message: `${offerProduct.name} agregado al carrito`,
      action: { label: "Ver carrito", onClick: toggleDrawer },
    });
    setTimeout(() => setJustAdded(false), 800);
  };

  const whatsappMsg = encodeURIComponent(
    `Hola! Quiero aprovechar la oferta del ${offerProduct.name} a $U ${currentOffer.offerPrice} 🔥`
  );
  const whatsappUrl = `https://api.whatsapp.com/send?phone=59892742097&text=${whatsappMsg}`;

  if (countdown.expired) return null;

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#1A0A0E] py-16 md:py-24">
      {/* Confetti pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

      <div className="container-custom section-padding !py-0 relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-display text-2xl-fluid md:text-4xl font-bold text-white text-center mb-10 md:mb-14"
          style={{ textShadow: "0 0 40px rgba(230,57,70,0.3)" }}
        >
          🔥 OFERTA DE LA SEMANA
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14 max-w-4xl mx-auto">
          {/* Product image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex-shrink-0"
          >
            <div
              className={`w-60 h-60 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br ${getCategoryGradient(offerProduct.category)} flex items-center justify-center border-2 border-secondary/30`}
            >
              <span className="text-7xl md:text-9xl">{offerProduct.categoryEmoji}</span>
            </div>

            {/* Discount badge */}
            <motion.span
              initial={{ scale: 0, rotate: -10 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 10 }}
              className="absolute -top-3 -right-3 bg-primary text-white font-display text-sm md:text-base font-bold px-4 py-2 rounded-full shadow-lg"
            >
              -{currentOffer.discount}% OFF
            </motion.span>
          </motion.div>

          {/* Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="font-body text-sm text-white/50 mb-1"
            >
              {offerProduct.categoryEmoji} {offerProduct.categoryLabel}
            </motion.span>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="font-display text-2xl md:text-3xl font-bold text-white mb-4"
            >
              {offerProduct.name}
            </motion.h3>

            {/* Prices */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="flex items-baseline gap-3 mb-6"
            >
              <span className="font-body text-lg text-white/40 line-through">
                $U {currentOffer.originalPrice}
              </span>
              <motion.span
                animate={{ opacity: [1, 0.8, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="font-display text-4xl md:text-5xl font-bold text-secondary"
              >
                $U {currentOffer.offerPrice}
              </motion.span>
            </motion.div>

            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45 }}
              className="mb-6"
            >
              <p className="font-body text-xs text-white/50 mb-3 uppercase tracking-wider">
                ⏰ Termina en:
              </p>
              <div className="flex gap-2 md:gap-3">
                <FlipUnit value={countdown.days} label="días" />
                <FlipUnit value={countdown.hours} label="hrs" />
                <FlipUnit value={countdown.minutes} label="min" />
                <FlipUnit value={countdown.seconds} label="seg" />
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-3 w-full"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-secondary hover:bg-yellow-400 text-[#1A0A0E] font-display font-bold text-base py-3.5 px-8 rounded-full transition-colors"
              >
                APROVECHAR OFERTA 💬
              </a>
              <motion.button
                onClick={handleAddToCart}
                animate={justAdded ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.2 }}
                className={`flex items-center justify-center gap-2 border-2 font-display font-semibold text-sm py-3 px-6 rounded-full transition-colors ${
                  justAdded
                    ? "border-whatsapp text-whatsapp"
                    : "border-white/20 text-white/80 hover:border-white/40"
                }`}
              >
                {justAdded ? <Check size={16} /> : <ShoppingCart size={16} />}
                {justAdded ? "¡Agregado!" : "Agregar al carrito"}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
