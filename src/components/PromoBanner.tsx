"use client";

import { motion } from "framer-motion";
import { Package, ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-gradient-to-r from-primary via-primary-dark to-accent-alt py-10 md:py-14">
        {/* Decorative */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 left-[10%] text-4xl">🍬</div>
          <div className="absolute bottom-2 right-[15%] text-3xl">🍫</div>
          <div className="absolute top-4 right-[30%] text-2xl">⭐</div>
          <div className="absolute bottom-3 left-[25%] text-3xl">🍿</div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                <Package size={28} className="text-white" />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white">
                  📦 ¿Tenés negocio? Precios mayoristas
                </h3>
                <p className="font-body text-white/80 text-sm md:text-base mt-1">
                  Kioscos, despensas y eventos · Descuentos reales por cantidad · Envío incluido
                </p>
              </div>
            </div>

            <a
              href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20consultar%20precios%20mayoristas%20%F0%9F%93%A6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary font-display font-semibold text-base px-6 py-3 rounded-full hover:bg-candy-bg transition-colors duration-200 flex-shrink-0"
            >
              Quiero precio mayorista
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
