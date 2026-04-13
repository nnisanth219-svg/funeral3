'use client';

import React, { useEffect, useRef } from 'react';

const WORDS = [
  'Every', 'memory', 'cherished.', 'Every', 'story', 'shared.',
  'Every', 'detail', 'considered.', 'Every', 'voice',
  'heard.', 'This', 'is', 'not', 'merely', 'a', 'ceremony —',
  'it', 'is', 'a', 'lasting', 'tribute.',
];

export default function ScrollRevealStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef?.current;
    if (!section) return;
    const words = section?.querySelectorAll<HTMLElement>('.reveal-word');

    const handleScroll = () => {
      const rect = section?.getBoundingClientRect();
      const winH = window.innerHeight;
      const startReveal = winH * 0.95;
      const endReveal = winH * 0.2;
      let progress = (startReveal - rect?.top) / (startReveal - endReveal);
      progress = Math.max(0, Math.min(1, progress));
      const activeCount = Math.floor(progress * words?.length);
      words?.forEach((w, i) =>
        i < activeCount ? w?.classList?.add('active') : w?.classList?.remove('active')
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 lg:py-40 bg-white border-y border-coral/10 relative overflow-hidden"
      id="traditions"
    >
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-serif text-[18vw] font-bold text-slate/[0.03] leading-none select-none whitespace-nowrap">
          Heritage
        </span>
      </div>
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Coral overline */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-12 h-px bg-coral/30" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-coral/80 font-medium">
            Our Philosophy
          </span>
          <div className="w-12 h-px bg-coral/30" />
        </div>

        <p className="font-serif text-3xl md:text-5xl lg:text-5xl leading-snug text-center text-slate">
          {WORDS?.map((word, i) => (
            <span key={i} className="reveal-word inline-block mr-[0.3em] mb-1">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}