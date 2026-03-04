"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Truck, Gift, Zap } from "lucide-react";

const announcements = [
  { icon: Truck, text: "🚚 Envío GRATIS en San José en compras desde $U 500", color: "text-secondary" },
  { icon: Gift, text: "🎁 Llevás 3, pagás 2 en gomitas seleccionadas", color: "text-accent" },
  { icon: Zap, text: "⚡ Pedí hoy antes de las 16h y te llega hoy mismo", color: "text-white" },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);

  // Rotate announcements
  useState(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % announcements.length), 4000);
    return () => clearInterval(id);
  });

  if (!visible) return null;

  const current = announcements[index];

  return (
    <div id="announcement-bar" className="bg-candy-dark text-white relative z-[60]">
      <div className="container-custom flex items-center justify-center py-2 px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="font-body text-xs md:text-sm font-medium text-center"
          >
            {current.text}
          </motion.p>
        </AnimatePresence>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors p-1"
          aria-label="Cerrar"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
