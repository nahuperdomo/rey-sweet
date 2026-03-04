"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const anchorLinks = [
  { label: "Inicio", anchor: "#inicio" },
  { label: "Nosotros", anchor: "#nosotros" },
  { label: "Productos", anchor: "#productos" },
  { label: "Cómo pedir", anchor: "#como-pedir" },
  { label: "Contacto", anchor: "#contacto" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const [barHeight, setBarHeight] = useState(0);
  const lastScrollY = useRef(0);
  const { totalItems, toggleDrawer } = useCart();
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Measure announcement bar and compute dynamic top offset
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);

      // Offset navbar below announcement bar, shrinking to 0 as user scrolls
      const bar = document.getElementById("announcement-bar");
      const bh = bar ? bar.offsetHeight : 0;
      setBarHeight(Math.max(0, bh - currentY));

      // Hide navbar on scroll down, show on scroll up
      if (currentY > 300) {
        setIsHidden(currentY > lastScrollY.current && currentY - lastScrollY.current > 5);
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };
    // Initial measure
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section detection with IntersectionObserver
  useEffect(() => {
    const sectionIds = anchorLinks.map((l) => l.anchor.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(`#${id}`);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isHidden && !isMobileOpen ? -100 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ top: barHeight }}
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-candy-bg/90 backdrop-blur-2xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom section-padding !py-0">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1.5">
              <span className="font-display text-xl md:text-2xl font-bold">
                <span className={isScrolled ? "text-chocolate" : "text-white"}>REY</span>
                <span className="text-primary"> SWEET</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {anchorLinks.map((link) => (
                <a
                  key={link.anchor}
                  href={isHome ? link.anchor : `/${link.anchor}`}
                  className={`font-body text-sm font-medium transition-colors duration-200 relative ${
                    isScrolled
                      ? "text-chocolate/70 hover:text-primary"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isHome && activeSection === link.anchor && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                    />
                  )}
                </a>
              ))}
              <Link
                href="/catalogo"
                className={`font-body text-sm font-medium transition-colors duration-200 relative ${
                  isScrolled
                    ? "text-chocolate/70 hover:text-primary"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Catálogo
                {pathname === "/catalogo" && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                  />
                )}
              </Link>
              {/* Cart icon */}
              <button
                onClick={toggleDrawer}
                className={`relative p-2 transition-colors ${isScrolled ? "text-chocolate/70 hover:text-primary" : "text-white/80 hover:text-white"}`}
                aria-label="Abrir carrito"
              >
                <ShoppingBag size={20} />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-dark text-white font-display text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 shadow-button"
              >
                Pedí ahora 🍭
              </a>
            </div>

            {/* Mobile cart + hamburger */}
            <div className="flex items-center gap-1 md:hidden">
              <button
                onClick={toggleDrawer}
                className={`relative p-2 transition-colors ${isScrolled ? "text-chocolate" : "text-white"}`}
                aria-label="Abrir carrito"
              >
                <ShoppingBag size={20} />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`md:hidden p-2 ${isScrolled ? "text-chocolate" : "text-white"}`}
              aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
            >
              <motion.div
                animate={{ rotate: isMobileOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-candy-bg/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {anchorLinks.map((link, i) => (
                <motion.a
                  key={link.anchor}
                  href={isHome ? link.anchor : `/${link.anchor}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, type: "spring", stiffness: 150, damping: 15 }}
                  onClick={() => setIsMobileOpen(false)}
                  className="font-display text-2xl text-chocolate hover:text-primary transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: anchorLinks.length * 0.08, type: "spring", stiffness: 150, damping: 15 }}
              >
                <Link
                  href="/catalogo"
                  onClick={() => setIsMobileOpen(false)}
                  className="font-display text-2xl text-chocolate hover:text-primary transition-colors"
                >
                  Catálogo
                </Link>
              </motion.div>
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (anchorLinks.length + 1) * 0.08 }}
                href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileOpen(false)}
                className="bg-whatsapp hover:bg-green-600 text-white font-display text-lg font-semibold px-8 py-3.5 rounded-full transition-colors"
              >
                Pedir por WhatsApp
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
