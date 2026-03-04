"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal } from "lucide-react";
import { categories } from "@/data/products";
import type { CategoryId } from "@/data/products";

interface FilterSidebarProps {
  selectedCategories: CategoryId[];
  onToggleCategory: (id: CategoryId) => void;
  priceMin: string;
  priceMax: string;
  onPriceMinChange: (v: string) => void;
  onPriceMaxChange: (v: string) => void;
  onClear: () => void;
  categoryCounts: Record<string, number>;
  hasActiveFilters: boolean;
}

function FilterContent({
  selectedCategories,
  onToggleCategory,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onClear,
  categoryCounts,
  hasActiveFilters,
}: FilterSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-display text-sm font-bold text-chocolate mb-3">Categorías</h3>
        <div className="space-y-2">
          {categories.map((c) => (
            <label
              key={c.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(c.id)}
                onChange={() => onToggleCategory(c.id)}
                className="w-4 h-4 rounded border-chocolate/20 text-primary focus:ring-primary/30 cursor-pointer"
              />
              <span className="font-body text-sm text-chocolate/80 group-hover:text-chocolate transition-colors flex-1">
                {c.emoji} {c.label}
              </span>
              <span className="font-body text-xs text-chocolate-light">
                {categoryCounts[c.id] ?? 0}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h3 className="font-display text-sm font-bold text-chocolate mb-3">Rango de precio</h3>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <input
              type="number"
              value={priceMin}
              onChange={(e) => onPriceMinChange(e.target.value)}
              placeholder="Min"
              min={0}
              className="w-full h-10 px-3 rounded-lg border border-chocolate/10 bg-white font-body text-sm text-chocolate placeholder:text-chocolate-light/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <span className="font-body text-xs text-chocolate-light">—</span>
          <div className="flex-1">
            <input
              type="number"
              value={priceMax}
              onChange={(e) => onPriceMaxChange(e.target.value)}
              placeholder="Max"
              min={0}
              className="w-full h-10 px-3 rounded-lg border border-chocolate/10 bg-white font-body text-sm text-chocolate placeholder:text-chocolate-light/50 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Clear */}
      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="w-full py-2.5 rounded-full border border-primary/30 text-primary font-display text-xs font-semibold hover:bg-primary/5 transition-colors"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}

// Desktop sidebar
export function FilterSidebarDesktop(props: FilterSidebarProps) {
  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-32 bg-white rounded-2xl p-5 shadow-card">
        <div className="flex items-center gap-2 mb-5">
          <SlidersHorizontal size={16} className="text-primary" />
          <h2 className="font-display text-base font-bold text-chocolate">Filtros</h2>
        </div>
        <FilterContent {...props} />
      </div>
    </aside>
  );
}

// Mobile drawer
export function FilterDrawerMobile({
  isOpen,
  onClose,
  ...props
}: FilterSidebarProps & { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[9991] backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 w-[300px] bg-candy-bg z-[9992] flex flex-col shadow-2xl lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-chocolate/10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-primary" />
                <h2 className="font-display text-lg font-bold text-chocolate">Filtros</h2>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-chocolate/5 flex items-center justify-center transition-colors"
                aria-label="Cerrar filtros"
              >
                <X size={20} className="text-chocolate" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              <FilterContent {...props} />
            </div>

            {/* Apply button */}
            <div className="border-t border-chocolate/10 p-4">
              <button
                onClick={onClose}
                className="w-full bg-primary hover:bg-primary-dark text-white font-display text-sm font-semibold py-3 rounded-full transition-colors"
              >
                Aplicar filtros
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
