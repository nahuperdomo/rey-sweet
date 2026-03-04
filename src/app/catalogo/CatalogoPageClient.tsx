"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronDown, LayoutGrid, List, SlidersHorizontal, ChevronRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import CatalogCard from "@/components/CatalogCard";
import { FilterSidebarDesktop, FilterDrawerMobile } from "@/components/FilterSidebar";
import { products, categories } from "@/data/products";
import type { CategoryId } from "@/data/products";

const ITEMS_PER_PAGE = 12;

type SortOption = "featured" | "price-asc" | "price-desc" | "name-az";
const sortLabels: Record<SortOption, string> = {
  featured: "Destacados",
  "price-asc": "Menor precio",
  "price-desc": "Mayor precio",
  "name-az": "Nombre A-Z",
};

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function CatalogoPageClient() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 200);
    return () => clearTimeout(t);
  }, [query]);

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [debouncedQuery, selectedCategories, sort, priceMin, priceMax]);

  // Lock body scroll when filter drawer is open
  useEffect(() => {
    document.body.style.overflow = filterDrawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [filterDrawerOpen]);

  // Lazy load more
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((c) => c + ITEMS_PER_PAGE);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];

    // Search
    if (debouncedQuery.trim()) {
      const q = normalize(debouncedQuery.trim());
      result = result.filter(
        (p) => normalize(p.name).includes(q) || normalize(p.categoryLabel).includes(q)
      );
    }

    // Category (multi-select)
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price range
    const min = priceMin ? Number(priceMin) : 0;
    const max = priceMax ? Number(priceMax) : Infinity;
    if (min > 0 || max < Infinity) {
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    // Sort
    switch (sort) {
      case "featured":
        result.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name-az":
        result.sort((a, b) => a.name.localeCompare(b.name, "es"));
        break;
    }

    return result;
  }, [debouncedQuery, selectedCategories, sort, priceMin, priceMax]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Category counts (respecting search + price)
  const categoryCounts = useMemo(() => {
    let base = [...products];
    if (debouncedQuery.trim()) {
      const q = normalize(debouncedQuery.trim());
      base = base.filter((p) => normalize(p.name).includes(q) || normalize(p.categoryLabel).includes(q));
    }
    const min = priceMin ? Number(priceMin) : 0;
    const max = priceMax ? Number(priceMax) : Infinity;
    if (min > 0 || max < Infinity) {
      base = base.filter((p) => p.price >= min && p.price <= max);
    }
    const counts: Record<string, number> = { all: base.length };
    categories.forEach((c) => {
      counts[c.id] = base.filter((p) => p.category === c.id).length;
    });
    return counts;
  }, [debouncedQuery, priceMin, priceMax]);

  const handleToggleCategory = useCallback((id: CategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategories([]);
    setPriceMin("");
    setPriceMax("");
  }, []);

  const hasActiveFilters = selectedCategories.length > 0 || priceMin !== "" || priceMax !== "";

  // Active filter tags
  const activeTags = useMemo(() => {
    const tags: { label: string; onRemove: () => void }[] = [];
    selectedCategories.forEach((id) => {
      const cat = categories.find((c) => c.id === id);
      if (cat) {
        tags.push({
          label: `${cat.emoji} ${cat.label}`,
          onRemove: () => setSelectedCategories((prev) => prev.filter((c) => c !== id)),
        });
      }
    });
    if (priceMin || priceMax) {
      const label = priceMin && priceMax
        ? `$U ${priceMin} — ${priceMax}`
        : priceMin
        ? `Desde $U ${priceMin}`
        : `Hasta $U ${priceMax}`;
      tags.push({
        label,
        onRemove: () => { setPriceMin(""); setPriceMax(""); },
      });
    }
    return tags;
  }, [selectedCategories, priceMin, priceMax]);

  const whatsappQueryUrl = `https://api.whatsapp.com/send?phone=59892742097&text=${encodeURIComponent(`Hola! Estoy buscando "${query}" en su tienda. ¿Lo tienen disponible? 🍭`)}`;

  const filterProps = {
    selectedCategories,
    onToggleCategory: handleToggleCategory,
    priceMin,
    priceMax,
    onPriceMinChange: setPriceMin,
    onPriceMaxChange: setPriceMax,
    onClear: handleClearFilters,
    categoryCounts,
    hasActiveFilters,
  };

  return (
    <div className="container-custom section-padding !pt-0">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-body text-xs text-chocolate-light mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
        <ChevronRight size={12} />
        <span className="text-chocolate font-semibold">Catálogo</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-chocolate mb-2">
          Nuestro catálogo completo
        </h1>
        <p className="font-body text-chocolate-light text-base">
          {products.length} productos disponibles. Filtrá, buscá y armá tu pedido.
        </p>
      </div>

      {/* Search + Sort + View + Filter button (mobile) */}
      <div className="flex flex-col gap-4 mb-6">
        {/* Search bar */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate-light/50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full h-12 md:h-14 pl-12 pr-10 rounded-full border border-chocolate/10 bg-white font-body text-sm text-chocolate placeholder:text-chocolate-light/50 shadow-sm focus:outline-none focus:border-primary focus:shadow-md transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-chocolate-light/50 hover:text-chocolate transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Controls row */}
        <div className="flex items-center gap-3">
          {/* Mobile filter button */}
          <button
            onClick={() => setFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 font-display text-xs font-semibold px-4 py-2.5 rounded-full border border-chocolate/10 bg-white text-chocolate/70 hover:border-primary/30 transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filtros
            {hasActiveFilters && (
              <span className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {selectedCategories.length + (priceMin || priceMax ? 1 : 0)}
              </span>
            )}
          </button>

          <div className="flex-1" />

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-1.5 font-body text-xs text-chocolate/70 bg-white border border-chocolate/10 px-3 py-2 rounded-full hover:border-primary/30 transition-colors"
            >
              {sortLabels[sort]}
              <ChevronDown size={14} className={`transition-transform ${sortOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-chocolate/10 py-1 z-20 min-w-[160px]"
                >
                  {(Object.keys(sortLabels) as SortOption[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => { setSort(key); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2 font-body text-xs transition-colors ${
                        sort === key ? "text-primary font-semibold bg-primary/5" : "text-chocolate/70 hover:bg-chocolate/5"
                      }`}
                    >
                      {sortLabels[key]}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* View toggle */}
          <div className="flex bg-white border border-chocolate/10 rounded-full overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`p-2 transition-colors ${view === "grid" ? "bg-primary text-white" : "text-chocolate/50 hover:text-chocolate"}`}
              aria-label="Vista grilla"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 transition-colors ${view === "list" ? "bg-primary text-white" : "text-chocolate/50 hover:text-chocolate"}`}
              aria-label="Vista lista"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Active filter tags */}
      {activeTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {activeTags.map((tag) => (
            <span
              key={tag.label}
              className="inline-flex items-center gap-1.5 bg-primary/10 text-primary font-display text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              {tag.label}
              <button onClick={tag.onRemove} className="hover:text-primary-dark transition-colors">
                <X size={12} />
              </button>
            </span>
          ))}
          <button
            onClick={handleClearFilters}
            className="font-body text-xs text-chocolate-light hover:text-primary transition-colors underline"
          >
            Limpiar todo
          </button>
        </div>
      )}

      {/* Main layout: sidebar + grid */}
      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <FilterSidebarDesktop {...filterProps} />

        {/* Products area */}
        <div className="flex-1 min-w-0">
          {/* Results count */}
          <p className="font-body text-xs text-chocolate-light mb-4">
            Mostrando {Math.min(visibleCount, filtered.length)} de {filtered.length} productos
          </p>

          {/* Product grid/list */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <span className="text-5xl block mb-4">🔍</span>
              <h3 className="font-display text-lg font-bold text-chocolate mb-2">
                No encontramos resultados
              </h3>
              <p className="font-body text-sm text-chocolate-light mb-4">
                Probá con otros filtros o consultanos directamente.
              </p>
              <a
                href={whatsappQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-display text-sm font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <MessageCircle size={16} />
                Consultar por WhatsApp
              </a>
            </motion.div>
          ) : (
            <motion.div
              layout
              className={
                view === "grid"
                  ? "grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5"
                  : "flex flex-col gap-3"
              }
            >
              <AnimatePresence mode="popLayout">
                {visible.map((p) => (
                  <CatalogCard key={p.id} product={p} view={view} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Load more sentinel */}
          {hasMore && (
            <div ref={loadMoreRef} className="flex justify-center py-8">
              <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <FilterDrawerMobile
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        {...filterProps}
      />
    </div>
  );
}
