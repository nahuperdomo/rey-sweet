"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import CatalogCard from "./CatalogCard";
import { products } from "@/data/products";

const PREVIEW_COUNT = 8;

export default function CatalogPreview() {
  const featured = useMemo(() => {
    // Prioritize featured products, then badge products, then first N
    const sorted = [...products].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      if (a.badge && !b.badge) return -1;
      if (!a.badge && b.badge) return 1;
      return 0;
    });
    return sorted.slice(0, PREVIEW_COUNT);
  }, []);

  return (
    <section id="productos" className="section-padding relative">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            Explorá nuestros productos 🛒
          </h2>
          <p className="font-body text-chocolate-light max-w-2xl mx-auto text-base-fluid">
            +{products.length} productos disponibles. Estos son algunos de los más pedidos.
          </p>
        </ScrollReveal>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5"
        >
          {featured.map((p) => (
            <CatalogCard key={p.id} product={p} view="grid" />
          ))}
        </motion.div>

        {/* CTA to full catalog */}
        <div className="text-center mt-10">
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-display text-base font-semibold px-8 py-3.5 rounded-full transition-colors shadow-button"
          >
            Ver catálogo completo
            <ArrowRight size={18} />
          </Link>
          <p className="font-body text-xs text-chocolate-light mt-3">
            Filtrá por categoría, precio y más
          </p>
        </div>
      </div>
    </section>
  );
}
