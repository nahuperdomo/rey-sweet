"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getWhatsAppLinkForCart } from "@/data/products";

export default function CartDrawer() {
  const { items, isOpen, totalItems, totalPrice, removeItem, updateQuantity, clearCart, setDrawerOpen } = useCart();
  const [confirmClear, setConfirmClear] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<"envio" | "retiro" | null>(null);
  const [showDeliveryPicker, setShowDeliveryPicker] = useState(false);
  const [orderSent, setOrderSent] = useState(false);

  const handleOrder = () => {
    if (!deliveryMethod) {
      setShowDeliveryPicker(true);
      return;
    }
    const url = getWhatsAppLinkForCart(items, deliveryMethod);
    window.open(url, "_blank");
    clearCart();
    setOrderSent(true);
    setTimeout(() => {
      setOrderSent(false);
      setDrawerOpen(false);
    }, 3000);
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
      return;
    }
    clearCart();
    setConfirmClear(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 z-[9991] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[400px] bg-candy-bg z-[9992] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-chocolate/10">
              <h2 className="font-display text-lg font-bold text-chocolate">
                Tu pedido ({totalItems})
              </h2>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-chocolate/5 flex items-center justify-center transition-colors"
                aria-label="Cerrar carrito"
              >
                <X size={20} className="text-chocolate" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {orderSent ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <span className="text-5xl">✅</span>
                  <h3 className="font-display text-xl font-bold text-chocolate">¡Pedido enviado!</h3>
                  <p className="font-body text-sm text-chocolate-light">Te respondemos enseguida por WhatsApp.</p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <span className="text-5xl">🛒</span>
                  <h3 className="font-display text-xl font-bold text-chocolate">Tu carrito está vacío</h3>
                  <p className="font-body text-sm text-chocolate-light">Agregá productos para armar tu pedido.</p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      document.getElementById("productos-estrella")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-primary hover:bg-primary-dark text-white font-display text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                  >
                    Ver productos
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, x: 100, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b border-chocolate/5 pb-4 mb-4 last:border-0"
                    >
                      <div className="flex gap-3">
                        <span className="text-2xl flex-shrink-0">{item.product.categoryEmoji}</span>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-sm font-semibold text-chocolate leading-tight">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-body text-xs text-chocolate-light">
                              $U {item.product.price} × {item.quantity}
                            </span>
                            <span className="font-display text-base font-bold text-primary">
                              $U {item.product.price * item.quantity}
                            </span>
                          </div>

                          {/* Quantity controls */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 rounded-full border border-chocolate/15 flex items-center justify-center hover:bg-chocolate/5 transition-colors disabled:opacity-30"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-display text-sm font-bold text-chocolate w-6 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full border border-chocolate/15 flex items-center justify-center hover:bg-chocolate/5 transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-primary/50 hover:text-primary transition-colors p-1"
                              aria-label={`Eliminar ${item.product.name}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !orderSent && (
              <div className="border-t border-chocolate/10 p-4 space-y-3">
                {/* Free shipping progress bar */}
                {(() => {
                  const FREE_SHIPPING = 500;
                  const remaining = FREE_SHIPPING - totalPrice;
                  const progress = Math.min((totalPrice / FREE_SHIPPING) * 100, 100);
                  return (
                    <div className="bg-candy-cream rounded-xl p-3">
                      {remaining > 0 ? (
                        <>
                          <p className="font-body text-xs text-chocolate mb-2">
                            🚚 ¡Te faltan <span className="font-bold text-primary">$U {remaining}</span> para envío gratis!
                          </p>
                          <div className="w-full h-2 bg-chocolate/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            />
                          </div>
                        </>
                      ) : (
                        <p className="font-body text-xs text-whatsapp font-semibold flex items-center gap-1">
                          ✅ ¡Tenés envío gratis! 🎉
                        </p>
                      )}
                    </div>
                  );
                })()}

                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm text-chocolate-light">Subtotal</span>
                  <span className="font-display text-2xl font-bold text-primary">
                    $U {totalPrice.toLocaleString("es-UY")}
                  </span>
                </div>

                {/* Delivery picker */}
                <AnimatePresence>
                  {showDeliveryPicker && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-xs text-chocolate-light mb-2">¿Cómo lo querés?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setDeliveryMethod("envio")}
                          className={`flex-1 py-2.5 rounded-full font-display text-xs font-semibold border-2 transition-colors ${
                            deliveryMethod === "envio"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-chocolate/10 text-chocolate/60 hover:border-primary/30"
                          }`}
                        >
                          🚚 Envío a domicilio
                        </button>
                        <button
                          onClick={() => setDeliveryMethod("retiro")}
                          className={`flex-1 py-2.5 rounded-full font-display text-xs font-semibold border-2 transition-colors ${
                            deliveryMethod === "retiro"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-chocolate/10 text-chocolate/60 hover:border-primary/30"
                          }`}
                        >
                          🏪 Retiro en local
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Order CTA */}
                <button
                  onClick={handleOrder}
                  className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-base py-3.5 rounded-full transition-colors shadow-whatsapp"
                >
                  <ShoppingBag size={18} />
                  {showDeliveryPicker && !deliveryMethod
                    ? "Elegí envío o retiro ☝️"
                    : "Pedir por WhatsApp 💬"}
                </button>

                {/* Clear */}
                <button
                  onClick={handleClear}
                  className="w-full text-center font-body text-xs text-primary/50 hover:text-primary transition-colors py-1"
                >
                  {confirmClear ? "¿Seguro? Confirmar" : "Vaciar carrito"}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
