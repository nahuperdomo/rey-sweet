"use client";

import { createContext, useContext, useReducer, useCallback, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Info, AlertTriangle, X } from "lucide-react";

type ToastType = "success" | "info" | "warning";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
  action?: { label: string; onClick: () => void };
  duration?: number;
}

type Action =
  | { type: "ADD"; payload: Toast }
  | { type: "REMOVE"; payload: string };

function reducer(state: Toast[], action: Action): Toast[] {
  switch (action.type) {
    case "ADD":
      return [...state.slice(-2), action.payload]; // max 3
    case "REMOVE":
      return state.filter((t) => t.id !== action.payload);
    default:
      return state;
  }
}

const ToastContext = createContext<{
  addToast: (toast: Omit<Toast, "id">) => void;
} | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be inside ToastProvider");
  return ctx;
}

const icons: Record<ToastType, typeof Check> = {
  success: Check,
  info: Info,
  warning: AlertTriangle,
};

const borderColors: Record<ToastType, string> = {
  success: "border-l-whatsapp",
  info: "border-l-blue-500",
  warning: "border-l-secondary",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, dispatch] = useReducer(reducer, []);

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    dispatch({ type: "ADD", payload: { ...toast, id } });

    setTimeout(() => {
      dispatch({ type: "REMOVE", payload: id });
    }, toast.duration ?? 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Toast container */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 md:bottom-auto md:top-24 md:right-6 md:left-auto md:translate-x-0 z-[9990] flex flex-col gap-2 w-[90vw] max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon = icons[toast.type];
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`bg-white rounded-xl shadow-card-hover border-l-4 ${borderColors[toast.type]} p-4 flex items-start gap-3`}
              >
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                  toast.type === "success" ? "bg-whatsapp/10 text-whatsapp" :
                  toast.type === "info" ? "bg-blue-50 text-blue-500" :
                  "bg-secondary/10 text-secondary-dark"
                }`}>
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-chocolate leading-tight">{toast.message}</p>
                  {toast.action && (
                    <button
                      onClick={toast.action.onClick}
                      className="font-display text-xs text-primary font-semibold mt-1 hover:underline"
                    >
                      {toast.action.label}
                    </button>
                  )}
                </div>
                <button
                  onClick={() => dispatch({ type: "REMOVE", payload: toast.id })}
                  className="flex-shrink-0 text-chocolate/30 hover:text-chocolate/60 transition-colors"
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
