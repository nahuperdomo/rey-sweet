"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const products = [
  { name: "Balde de Pop Grande", price: 220, badge: "Popular", gradient: "from-red-500 to-yellow-400", emoji: "🍿" },
  { name: "Balde de Pop Mediano", price: 195, badge: null, gradient: "from-orange-400 to-red-400", emoji: "🍿" },
  { name: "Bolsa de Pop Rey Sweet", price: 155, badge: null, gradient: "from-yellow-400 to-orange-400", emoji: "🍿" },
  { name: "Bolsa Gift Rey Sweet", price: 22, badge: "Promo", gradient: "from-pink-400 to-red-400", emoji: "🎁" },
  { name: "Casco Alcancía Star Wars", price: 450, badge: "Nuevo", gradient: "from-gray-700 to-blue-600", emoji: "🪖" },
  { name: "Vaso Frozen Anna/Elsa", price: 230, badge: null, gradient: "from-blue-400 to-cyan-300", emoji: "❄️" },
  { name: "Combo Soul Vaso + Tambor", price: 330, badge: null, gradient: "from-violet-500 to-blue-400", emoji: "🥁" },
  { name: "Llavero Rápido y Furioso", price: 120, badge: null, gradient: "from-red-600 to-orange-500", emoji: "🏎️" },
  { name: "Llavero Trolls", price: 120, badge: null, gradient: "from-pink-400 to-purple-400", emoji: "🧌" },
  { name: "Caja Metal Rápido y Furioso", price: 380, badge: null, gradient: "from-gray-600 to-red-500", emoji: "📦" },
  { name: "Gomi Dulce Beso Fresa 200g", price: null, badge: null, gradient: "from-pink-500 to-red-300", emoji: "🍬" },
  { name: "Soporte de Brochette", price: 370, badge: null, gradient: "from-amber-400 to-orange-400", emoji: "🍡" },
];

function whatsappLink(name: string, price: number | null) {
  const priceText = price ? ` ($U ${price})` : "";
  const msg = encodeURIComponent(`Hola! Me interesa ${name}${priceText} 🍭`);
  return `https://api.whatsapp.com/send?phone=59892742097&text=${msg}`;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: springBouncy },
};

export default function FeaturedProduct() {
  return (
    <section className="section-padding bg-candy-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="container-custom">
        <ScrollReveal className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            🔥 Lo más pedido
          </h2>
          <p className="font-body text-chocolate-light max-w-xl mx-auto text-base-fluid">
            Nuestros productos favoritos de los clientes. Todos los precios en pesos uruguayos.
          </p>
        </ScrollReveal>

        {/* Mobile: horizontal scroll / Desktop: grid */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto snap-container pb-4 -mx-4 px-4">
            {products.map((p) => (
              <ProductCard key={p.name} product={p} mobile />
            ))}
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {products.map((p) => (
            <motion.div key={p.name} variants={cardVariants}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({
  product: p,
  mobile = false,
}: {
  product: (typeof products)[number];
  mobile?: boolean;
}) {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-transparent hover:border-primary/20 flex-shrink-0 ${
        mobile ? "w-[75vw] max-w-[280px] snap-item" : ""
      }`}
    >
      {/* Image placeholder */}
      <div className={`relative aspect-square bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-5xl group-hover:scale-110 transition-transform duration-400">
          {p.emoji}
        </span>
        {p.badge && (
          <span className={`absolute top-3 left-3 text-xs font-display font-semibold px-3 py-1 rounded-full ${
            p.badge === "Popular"
              ? "bg-primary text-white"
              : p.badge === "Nuevo"
              ? "bg-accent-alt text-white"
              : "bg-secondary text-chocolate"
          }`}>
            {p.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-sm font-semibold text-chocolate mb-2 leading-tight line-clamp-2">
          {p.name}
        </h3>

        {/* Price — BIG */}
        <div className="mb-3">
          {p.price ? (
            <span className="font-display text-2xl md:text-3xl font-bold text-primary">
              $U {p.price}
            </span>
          ) : (
            <span className="font-body text-sm text-chocolate-light">Consultar precio</span>
          )}
        </div>

        {/* CTA */}
        <a
          href={whatsappLink(p.name, p.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-display text-sm font-semibold py-2.5 rounded-full transition-colors duration-200"
        >
          <MessageCircle size={16} />
          Pedir
        </a>
      </div>
    </div>
  );
}
