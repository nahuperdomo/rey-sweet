"use client";

import { motion } from "framer-motion";
import { MessageCircle, ExternalLink } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

export default function NotFoundCTA() {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-candy-dark p-8 md:p-12">
      {/* Decorative emojis */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07] select-none">
        <span className="absolute top-4 left-[8%] text-4xl">🍬</span>
        <span className="absolute bottom-6 right-[12%] text-3xl">🍫</span>
        <span className="absolute top-8 right-[30%] text-2xl">🧸</span>
        <span className="absolute bottom-4 left-[25%] text-3xl">🎬</span>
        <span className="absolute top-1/2 left-[5%] text-2xl">⭐</span>
        <span className="absolute top-6 left-[50%] text-3xl">🍿</span>
      </div>

      <ScrollReveal className="relative z-10 max-w-2xl mx-auto text-center">
        <h3 className="font-display text-2xl-fluid font-bold text-white mb-4">
          💎 ¿Buscás algo específico?
        </h3>
        <p className="font-body text-base text-white/60 leading-relaxed mb-8 max-w-lg mx-auto">
          Tenemos cientos de productos que no están en la web. Escribinos y te mandamos fotos al instante.
          Pedidos especiales y mayoristas también.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Estoy%20buscando%20un%20producto%20que%20no%20encuentro%20en%20la%20web%20%F0%9F%94%8D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-base px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-whatsapp/30"
          >
            <MessageCircle size={18} />
            Escribinos por WhatsApp 💬
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20ver%20el%20cat%C3%A1logo%20completo%20%F0%9F%93%8B"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-display font-semibold text-base px-7 py-3.5 rounded-full transition-all duration-200"
          >
            Ver catálogo completo 📋
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </ScrollReveal>
    </div>
  );
}
