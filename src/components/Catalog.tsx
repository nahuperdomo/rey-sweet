"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronDown, LayoutGrid, List, MessageCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import CatalogCard from "./CatalogCard";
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

// Remove accents for search matching
function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortOpen, setSortOpen] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 200);
    return () => clearTimeout(t);
  }, [query]);

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [debouncedQuery, activeCategory, sort]);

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

    // Category
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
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
  }, [debouncedQuery, activeCategory, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Category counts (respecting search)
  const categoryCounts = useMemo(() => {
    const base = debouncedQuery.trim()
      ? products.filter((p) => {
          const q = normalize(debouncedQuery.trim());
          return normalize(p.name).includes(q) || normalize(p.categoryLabel).includes(q);
        })
      : products;
    const counts: Record<string, number> = { all: base.length };
    categories.forEach((c) => {
      counts[c.id] = base.filter((p) => p.category === c.id).length;
    });
    return counts;
  }, [debouncedQuery]);

  const handleCategoryClick = useCallback((id: CategoryId | "all") => {
    setActiveCategory((prev) => (prev === id ? "all" : id));
  }, []);

  const whatsappQueryUrl = `https://api.whatsapp.com/send?phone=59892742097&text=${encodeURIComponent(`Hola! Estoy buscando "${query}" en su tienda. ¿Lo tienen disponible? 🍭`)}`;

  return (
    <section id="productos" className="section-padding relative">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            Explorá todo y armá tu pedido 🛒
          </h2>
          <p className="font-body text-chocolate-light max-w-2xl mx-auto text-base-fluid">
            +40 productos disponibles. Buscá lo que querés, agregá al carrito y pedí por WhatsApp.
          </p>
        </ScrollReveal>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-6">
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
        </div>

        {/* Filter pills + controls row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => handleCategoryClick("all")}
              className={`flex-shrink-0 font-display text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                activeCategory === "all"
                  ? "bg-primary text-white"
                  : "bg-white border border-chocolate/10 text-chocolate/70 hover:border-primary/30"
              }`}
            >
              Todos ({categoryCounts.all})
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => handleCategoryClick(c.id)}
                className={`flex-shrink-0 font-display text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
                  activeCategory === c.id
                    ? "bg-primary text-white"
                    : "bg-white border border-chocolate/10 text-chocolate/70 hover:border-primary/30"
                }`}
              >
                {c.emoji} {c.label} ({categoryCounts[c.id] ?? 0})
              </button>
            ))}
          </div>

          {/* Sort + view toggle */}
          <div className="flex items-center gap-3 flex-shrink-0">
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
                        onClick={() => {
                          setSort(key);
                          setSortOpen(false);
                        }}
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
              No encontramos &ldquo;{debouncedQuery}&rdquo;
            </h3>
            <p className="font-body text-sm text-chocolate-light mb-4">
              ¿Querés consultarnos directamente?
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
                ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5"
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
    </section>
  );
}
