"use client";

import { motion } from "framer-motion";
import { Smartphone, MessageCircle, PartyPopper } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };

const steps = [
  {
    number: "1",
    icon: Smartphone,
    title: "Elegí tus productos",
    description: "Navegá el catálogo acá mismo o decinos qué buscás. Te armamos el pedido.",
    color: "text-primary bg-primary/10",
    numColor: "text-primary/15",
  },
  {
    number: "2",
    icon: MessageCircle,
    title: "Escribinos por WhatsApp",
    description: "Un mensaje y listo. Te confirmamos al toque. Pagás cuando recibís.",
    color: "text-whatsapp bg-whatsapp/10",
    numColor: "text-whatsapp/15",
  },
  {
    number: "3",
    icon: PartyPopper,
    title: "Recibilo o pasá a buscar",
    description: "Envío gratis desde $U 500 o retirá en el local. Mismo día si pedís antes de las 16h.",
    color: "text-secondary-dark bg-secondary/10",
    numColor: "text-secondary/15",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: springBouncy,
  },
};

export default function HowToOrder() {
  return (
    <section id="como-pedir" className="section-padding bg-candy-dark relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl-fluid font-bold text-white mb-4 text-balance">
            Pedí en 2 minutos 📱
          </h2>
          <p className="font-body text-white/60 max-w-xl mx-auto text-base-fluid">
            Sin registros, sin complicaciones. Elegí, mandá un mensaje y listo.
          </p>
        </ScrollReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8 md:gap-6 max-w-4xl mx-auto"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={stepVariants}
              className="relative text-center"
            >
              {/* Connector (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/20 to-transparent" />
              )}

              {/* Big number behind */}
              <div className="relative inline-block mb-6">
                <span className={`absolute -top-6 -right-6 font-display text-8xl font-bold ${step.numColor} select-none`}>
                  {step.number}
                </span>
                <div className={`relative w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center mx-auto shadow-lg`}>
                  <step.icon size={30} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="font-body text-sm text-white/60 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <ScrollReveal className="text-center mt-12">
          <a
            href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-lg px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-whatsapp/30 hover:-translate-y-0.5"
          >
            <MessageCircle size={20} />
            Quiero hacer mi pedido ahora
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
