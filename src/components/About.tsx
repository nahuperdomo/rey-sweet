"use client";

import { motion } from "framer-motion";
import { DollarSign, Truck, Shield, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const features = [
  {
    icon: Truck,
    title: "Envío gratis desde $U 500",
    description: "Envío a domicilio en San José. Pedí hoy y recibilo hoy mismo.",
    color: "bg-primary/10 text-primary",
    border: "border-primary/20",
  },
  {
    icon: Shield,
    title: "Pago contra entrega",
    description: "Pagás cuando recibís. Sin riesgos, sin sorpresas.",
    color: "bg-secondary/10 text-secondary-dark",
    border: "border-secondary/20",
  },
  {
    icon: Zap,
    title: "Respuesta en minutos",
    description: "Te respondemos por WhatsApp al instante. Sin esperas.",
    color: "bg-whatsapp/10 text-whatsapp",
    border: "border-whatsapp/20",
  },
  {
    icon: DollarSign,
    title: "Precio mayorista",
    description: "Llevás más, pagás menos. Descuentos por cantidad para tu negocio.",
    color: "bg-accent/10 text-accent",
    border: "border-accent/20",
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
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springBouncy,
  },
};

export default function About() {
  return (
    <section id="nosotros" className="section-padding bg-candy-cream relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-custom">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            Comprá tranquilo, recibí rápido 👑
          </h2>
          <p className="font-body text-chocolate-light max-w-2xl mx-auto text-base-fluid">
            +500 clientes confían en Rey Sweet cada mes. Esto es lo que nos diferencia.
          </p>
        </ScrollReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 border ${f.border}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${f.color} flex items-center justify-center mb-4`}>
                <f.icon size={26} />
              </div>
              <h3 className="font-display text-lg font-semibold text-chocolate mb-2">
                {f.title}
              </h3>
              <p className="font-body text-sm text-chocolate-light leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
