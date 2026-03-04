"use client";

import ScrollReveal from "../ScrollReveal";
import HeroProducts from "./HeroProducts";
import FeaturedGrid from "./FeaturedGrid";
import NotFoundCTA from "./NotFoundCTA";

export default function ProductShowcase() {
  return (
    <section id="productos-estrella" className="section-padding relative">
      <div className="container-custom">
        {/* Section header */}
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            Lo que todos están comprando ⭐
          </h2>
          <p className="font-body text-chocolate-light max-w-2xl mx-auto text-base-fluid">
            Los productos más pedidos esta semana. Agregá al carrito y pedí en segundos.
          </p>
        </ScrollReveal>

        {/* A) Hero Products */}
        <div className="mb-16 md:mb-20">
          <HeroProducts />
        </div>

        {/* B) Featured Grid */}
        <div className="mb-16 md:mb-20">
          <FeaturedGrid />
        </div>

        {/* C) Not Found CTA */}
        <NotFoundCTA />
      </div>
    </section>
  );
}
