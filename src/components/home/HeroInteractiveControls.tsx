'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { BrandIntro } from '@/components/brand/BrandIntro';

export function HeroInteractiveControls() {
  const [replay, setReplay] = useState(false);

  return (
    <>
      <BrandIntro forceOpen={replay} onClose={() => setReplay(false)} />
      <button
        type="button"
        onClick={() => setReplay(true)}
        className="inline-flex items-center gap-2 min-h-[46px] pl-2.5 pr-4 rounded-full border border-[#E5E7EB] bg-[#FAFAFB] text-xs font-mono uppercase tracking-[0.1em] text-[#52525B] hover:text-[#18181B] hover:border-[#D4D4D8] hover:bg-[#F4F4F5] active:scale-[0.98] transition-all cursor-pointer"
      >
        <span className="w-7 h-7 rounded-full bg-[#0070F3]/10 text-[#0070F3] flex items-center justify-center">
          <Play size={11} aria-hidden="true" />
        </span>
        <span>Intro</span>
      </button>
    </>
  );
}
