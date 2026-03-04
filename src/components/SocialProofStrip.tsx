"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Star, Truck, Clock } from "lucide-react";

const stats = [
  { icon: ShoppingBag, value: "500+", label: "pedidos este mes", color: "text-primary" },
  { icon: Star, value: "4.9/5", label: "clientes satisfechos", color: "text-secondary-dark" },
  { icon: Truck, value: "Mismo día", label: "envío en San José", color: "text-whatsapp" },
  { icon: Clock, value: "< 2 hrs", label: "respuesta WhatsApp", color: "text-accent" },
];

export default function SocialProofStrip() {
  return (
    <div className="bg-white border-y border-chocolate/5 py-4 md:py-5 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-xl bg-candy-cream flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div>
                <span className="font-display text-base md:text-lg font-bold text-chocolate block leading-tight">
                  {stat.value}
                </span>
                <span className="font-body text-[11px] text-chocolate-light leading-tight">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
