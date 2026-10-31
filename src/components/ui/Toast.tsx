'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, 'id'>) => void;
  addToast: (item: Omit<ToastItem, 'id'>) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isStackHovered, setIsStackHovered] = useState(false);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ type, title, description, duration = 4200 }: Omit<ToastItem, 'id'>) => {
      const id = Math.random().toString(36).slice(2, 9);
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description, duration }]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const contextValue: ToastContextValue = {
    toast: addToast,
    addToast,
    success: (title, description) => addToast({ type: 'success', title, description }),
    error: (title, description) => addToast({ type: 'error', title, description }),
    info: (title, description) => addToast({ type: 'info', title, description }),
  };

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />,
    info: <Info className="w-4 h-4 text-accent shrink-0" />,
  };

  // Reverse so newest is index 0
  const orderedToasts = [...toasts].reverse();

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {/* UIArc-style Isometric Depth Toast Stack (Expands on Hover) */}
      <div
        aria-live="polite"
        onMouseEnter={() => setIsStackHovered(true)}
        onMouseLeave={() => setIsStackHovered(false)}
        className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 max-w-sm w-full pointer-events-none"
      >
        <AnimatePresence mode="popLayout">
          {orderedToasts.map((t, revIdx) => {
            const scale = isStackHovered ? 1 : Math.max(0.88, 1 - revIdx * 0.05);
            const yOffset = isStackHovered ? 0 : revIdx * -8;
            const opacity = isStackHovered ? 1 : Math.max(0.65, 1 - revIdx * 0.16);

            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity, y: yOffset, scale }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.14 } }}
                transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                style={{ zIndex: 40 - revIdx }}
                className={cn(
                  'pointer-events-auto w-full p-4 rounded-lg border border-border-bright/80 bg-[#0E1219]/95 backdrop-blur-md shadow-architectural',
                  'flex items-start justify-between gap-3 text-left'
                )}
              >
                <div className="flex items-start gap-3 mt-0.5">
                  {icons[t.type]}
                  <div>
                    <h4 className="text-xs font-semibold text-text-primary tracking-tight font-sans">
                      {t.title}
                    </h4>
                    {t.description && (
                      <p className="text-[11px] text-text-secondary mt-0.5 font-mono leading-relaxed">
                        {t.description}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeToast(t.id)}
                  aria-label="Cerrar notificación"
                  className="text-text-secondary hover:text-text-primary p-1 rounded transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe ser utilizado dentro de un ToastProvider');
  }
  return context;
}
