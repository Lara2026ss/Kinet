'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

interface BrandIntroProps {
  /** Si se pasa true externamente, permite volver a reproducir la intro bajo demanda */
  forceOpen?: boolean;
  onClose?: () => void;
}

const INTRO_SEEN_KEY = 'alvryx_brand_intro_seen_v6_light';

export function BrandIntro({ forceOpen = false, onClose }: BrandIntroProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (forceOpen) {
      setVisible(true);
      return;
    }
    if (prefersReduced) return;
    try {
      const seen = sessionStorage.getItem(INTRO_SEEN_KEY);
      if (!seen) {
        setVisible(true);
        sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      }
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
  }, [forceOpen, prefersReduced]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const timer = window.setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, prefersReduced ? 800 : 1900);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [visible, onClose, prefersReduced]);

  const dismiss = () => {
    setVisible(false);
    onClose?.();
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Presentación de marca ALVRYX"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-[#18181B] px-6"
        >
          <button
            type="button"
            onClick={dismiss}
            className="absolute top-6 right-6 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-xs font-mono tracking-widest uppercase text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <span>Omitir</span>
            <X size={14} aria-hidden="true" />
          </button>

          <div className="relative flex flex-col items-center text-center max-w-md">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 mb-6 rounded-[28px] border border-[#EAECEF] bg-[#FAFAFB] shadow-[0_8px_32px_rgba(15,23,42,0.05)] flex items-center justify-center p-6"
            >
              <img
                src="/brand/alvryx-official-mark.png"
                alt="Emblema ALVRYX"
                width={120}
                height={120}
                className="w-full h-full object-contain select-none"
              />
            </motion.div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <img
                src="/brand/alvryx-official-horizontal.png"
                alt="ALVRYX"
                width={160}
                height={36}
                className="h-8 w-auto object-contain"
              />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717A]">
                INFRAESTRUCTURA · WEB · DEEPCORE · INNOVACIÓN
              </span>
            </motion.div>

            <div className="mt-8 w-36 h-[2px] bg-[#EAECEF] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0.7 : 1.7, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#0070F3]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
