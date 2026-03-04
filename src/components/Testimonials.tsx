"use client";

import { motion } from "framer-motion";
import { Star, MessageCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const testimonials = [
  {
    name: "María G.",
    location: "San José de Mayo",
    text: "Mis hijos aman los baldes de pop! Siempre tenemos en casa. Los precios son los mejores de San José 🍿",
    rating: 5,
    product: "Balde de Pop Grande",
    bgColor: "bg-primary/5 border-primary/15",
  },
  {
    name: "Carlos R.",
    location: "San José de Mayo",
    text: "Compré los vasos de Frozen para el cumple de mi hija y quedaron todos encantados. Hermosos! ❄️",
    rating: 5,
    product: "Vaso Frozen Elsa",
    bgColor: "bg-blue-50 border-blue-200/50",
  },
  {
    name: "Ana M.",
    location: "Libertad",
    text: "Excelente atención por WhatsApp, super rápidos. Los alfajores Babilonia son adictivos 😍",
    rating: 5,
    product: "Alfajores Babilonia",
    bgColor: "bg-secondary/5 border-secondary/15",
  },
  {
    name: "Laura P.",
    location: "San José de Mayo",
    text: "Pedí a las 3 y a las 5 ya lo tenía en casa. Increíble la rapidez. El combo Soul es espectacular 🎵",
    rating: 5,
    product: "Combo Soul",
    bgColor: "bg-accent/5 border-accent/15",
  },
  {
    name: "Diego F.",
    location: "Rodriguez",
    text: "Compro al por mayor para mi kiosco. Siempre los mejores precios y variedad. Recomendadísimo 👏",
    rating: 5,
    product: "Compra mayorista",
    bgColor: "bg-whatsapp/5 border-whatsapp/15",
  },
  {
    name: "Valentina S.",
    location: "San José de Mayo",
    text: "El casco de Star Wars es INCREÍBLE. Mi hijo no lo suelta. Y el llavero de regalo, un gesto hermoso 🌟",
    rating: 5,
    product: "Casco Star Wars",
    bgColor: "bg-accent-alt/5 border-accent-alt/15",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springBouncy,
  },
};

export default function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute -top-10 right-10 w-32 h-32 bg-accent/5 rounded-full blur-2xl" />

      <div className="container-custom">
        <ScrollReveal className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-3 text-balance">
            +500 clientes nos eligen ⭐
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="text-secondary fill-secondary" />
              ))}
            </div>
            <span className="font-display text-lg font-bold text-chocolate">4.9/5</span>
          </div>
          <p className="font-body text-chocolate-light max-w-xl mx-auto text-base-fluid">
            Calificación promedio de nuestros clientes en San José y alrededores.
          </p>
        </ScrollReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className={`rounded-2xl p-6 border-2 ${t.bgColor} flex flex-col`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-secondary fill-secondary" />
                ))}
              </div>

              <p className="font-body text-chocolate/80 text-sm leading-relaxed mb-4 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Product tag */}
              <span className="inline-block bg-chocolate/5 text-chocolate/50 font-body text-[10px] font-semibold px-2.5 py-1 rounded-full w-fit mb-4">
                Compró: {t.product}
              </span>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                  <span className="font-display text-xs font-bold text-chocolate/60">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <span className="font-body text-sm font-semibold text-chocolate block leading-tight">
                    {t.name}
                  </span>
                  <span className="font-body text-[10px] text-chocolate-light">
                    {t.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-base px-8 py-4 rounded-full transition-colors shadow-whatsapp"
          >
            <MessageCircle size={18} />
            Unite a los +500 que ya compraron
          </a>
        </motion.div>
      </div>
    </section>
  );
}
