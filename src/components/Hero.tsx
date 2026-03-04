"use client";

import { motion } from "framer-motion";
import { ChevronDown, MessageCircle, Store, ShoppingBag, Truck } from "lucide-react";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: springBouncy },
};

const logoPop = {
  hidden: { opacity: 0, scale: 0.3 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { ...springBouncy, stiffness: 200 },
  },
};

const services = [
  { icon: Store, label: "En el local" },
  { icon: ShoppingBag, label: "Para llevar" },
  { icon: Truck, label: "A domicilio" },
];

// Floating candy decorations
const candies = [
  { emoji: "🍬", top: "15%", left: "8%", size: "text-3xl", delay: 1.2, duration: 7 },
  { emoji: "🍭", top: "20%", right: "12%", size: "text-4xl", delay: 1.4, duration: 6 },
  { emoji: "🍫", bottom: "25%", left: "5%", size: "text-2xl", delay: 1.6, duration: 8 },
  { emoji: "🍿", top: "35%", right: "6%", size: "text-3xl", delay: 1.0, duration: 7 },
  { emoji: "⭐", bottom: "30%", right: "15%", size: "text-2xl", delay: 1.8, duration: 9 },
  { emoji: "🧸", top: "60%", left: "10%", size: "text-2xl", delay: 2.0, duration: 8 },
  { emoji: "🎬", bottom: "20%", left: "20%", size: "text-xl", delay: 1.5, duration: 7 },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient — vibrant */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/80 to-secondary/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-candy-dark/20 to-transparent" />

      {/* Decorative blobs */}
      <div className="absolute top-10 right-[-5%] w-72 h-72 md:w-[500px] md:h-[500px] bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-[-5%] w-60 h-60 md:w-96 md:h-96 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-alt/10 rounded-full blur-3xl" />

      {/* Floating candy decorations */}
      {candies.map((c, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ delay: c.delay, ...springBouncy }}
          className={`absolute ${c.size} select-none pointer-events-none hidden md:block`}
          style={{
            top: c.top,
            left: c.left,
            right: c.right,
            bottom: c.bottom,
            animation: `float ${c.duration}s ease-in-out infinite`,
            animationDelay: `${c.delay}s`,
          } as React.CSSProperties}
        >
          {c.emoji}
        </motion.span>
      ))}

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-6 flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-body font-semibold px-4 py-2 rounded-full border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Abierto ahora
          </span>
          <span className="inline-flex items-center gap-1.5 bg-secondary/20 backdrop-blur-sm text-secondary text-xs font-body font-bold px-3 py-1.5 rounded-full border border-secondary/20">
            ⭐ +500 pedidos este mes
          </span>
        </motion.div>

        {/* Crown + Logo */}
        <motion.div variants={logoPop}>
          <svg
            viewBox="0 0 64 40"
            className="w-16 h-10 mx-auto mb-2 text-secondary drop-shadow-lg"
            fill="currentColor"
          >
            <path d="M4 36L8 12l12 14L32 4l12 22 12-14 4 24H4z" />
            <circle cx="8" cy="10" r="3" />
            <circle cx="32" cy="2" r="3" />
            <circle cx="56" cy="10" r="3" />
          </svg>
          <h1 className="font-display text-hero font-bold text-white drop-shadow-lg tracking-tight">
            REY SWEET
          </h1>
        </motion.div>

        {/* Slogan */}
        <motion.p
          variants={item}
          className="font-body text-lg sm:text-xl md:text-2xl text-white/90 font-medium tracking-wide mb-8 mt-2"
        >
          lo más dulce para vos
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
        >
          <a
            href="#productos-estrella"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary font-display font-semibold text-base sm:text-lg px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-white/20 hover:-translate-y-0.5 hover:bg-candy-bg"
          >
            Quiero ver los productos 🍭
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-base sm:text-lg px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-whatsapp/30 hover:-translate-y-0.5"
          >
            <MessageCircle size={20} />
            Pedí ahora por WhatsApp
          </a>
        </motion.div>

        {/* Trust micro-copy */}
        <motion.p variants={item} className="font-body text-xs text-white/60 mb-10">
          🚚 Envío gratis desde $U 500 · 💳 Pago contra entrega · ⚡ Respuesta inmediata
        </motion.p>

        {/* Service indicators */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-6 sm:gap-10"
        >
          {services.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-white/80">
              <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Icon size={20} className="text-white" />
              </div>
              <span className="font-body text-xs sm:text-sm font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={24} className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
