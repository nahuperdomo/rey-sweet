"use client";

import { motion } from "framer-motion";
import type { Category } from "./data/products";
import { categoryLabels } from "./data/products";

interface CategoryFilterProps {
  activeCategory: Category | "all";
  onSelect: (cat: Category | "all") => void;
  availableCategories: Category[];
}

export default function CategoryFilter({
  activeCategory,
  onSelect,
  availableCategories,
}: CategoryFilterProps) {
  const tabs: { key: Category | "all"; label: string; emoji?: string }[] = [
    { key: "all", label: "Todos" },
    ...availableCategories.map((cat) => ({
      key: cat,
      label: categoryLabels[cat].label,
      emoji: categoryLabels[cat].emoji,
    })),
  ];

  return (
    <div className="flex gap-2 overflow-x-auto snap-container pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onSelect(tab.key)}
          className={`relative flex-shrink-0 font-display text-sm font-semibold px-4 py-2 rounded-full transition-colors duration-200 border ${
            activeCategory === tab.key
              ? "bg-primary text-white border-primary shadow-button"
              : "bg-white text-chocolate/70 border-chocolate/10 hover:border-primary/30 hover:text-chocolate"
          }`}
        >
          {tab.emoji && <span className="mr-1">{tab.emoji}</span>}
          {tab.label}
          {activeCategory === tab.key && (
            <motion.span
              layoutId="filter-active"
              className="absolute inset-0 bg-primary rounded-full -z-10"
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
