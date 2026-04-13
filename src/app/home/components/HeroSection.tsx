'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const items = el?.querySelectorAll<HTMLElement>('.anim-fade-slide, .anim-fade');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('animate');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items?.forEach((item) => io?.observe(item));
    return () => io?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col lg:flex-row pt-0"
      id="hero">

      {/* ── Left: Photograph ── */}
      <div className="relative w-full lg:w-1/2 min-h-[55vw] lg:min-h-screen hero-photo-panel">
        <AppImage
          src="https://images.unsplash.com/photo-1638824969378-3a0a558b30b8"
          alt="Gentle hands holding a delicate white flower, symbolizing care and remembrance"
          fill
          className="object-cover object-center"
          priority />

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate/10 via-transparent to-sand/20 pointer-events-none" />
        {/* Bottom fade into sand */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sand to-transparent lg:hidden pointer-events-none" />

        {/* Floating caption */}
        <div className="absolute bottom-10 left-8 anim-fade delay-600">
          <div className="service-tag">
            <span className="w-4 h-px bg-coral inline-block" />
            Since 1987 · Serving Families Nationwide
          </div>
        </div>
      </div>
      {/* ── Right: Text ── */}
      <div className="relative w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-14 lg:px-16 xl:px-20 py-20 lg:py-0 bg-sand">
        {/* Decorative vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-coral/15 to-transparent hidden lg:block" />

        <div className="max-w-lg">
          {/* Overline */}
          <div className="anim-fade-slide delay-100 mb-6">
            <span className="service-tag">
              <span className="w-4 h-px bg-coral inline-block" />
              Memorial Services
            </span>
          </div>

          {/* Headline */}
          <div className="anim-fade-slide delay-200">
            <h1 className="font-serif text-display text-slate leading-none mb-6">
              Honoring Lives with{' '}
              <span className="italic text-coral">Grace and Care.</span>
            </h1>
          </div>

          {/* Subline */}
          <div className="anim-fade-slide delay-300">
            <p className="text-base font-medium text-coral/80 tracking-wide mb-10">
              Guiding families through meaningful farewells since 1987.
            </p>
          </div>

          {/* Body */}
          <div className="anim-fade-slide delay-400">
            <p className="text-[15px] leading-relaxed text-slate/60 mb-12 font-light">
              From the first conversation to the final farewell, we attend to every detail — so you can be fully present with those who matter most. Every service we create reflects a unique life, lovingly remembered.
            </p>
          </div>

          {/* CTAs */}
          <div className="anim-fade-slide delay-500 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="btn-primary px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full text-center">

              Speak With Our Team
            </a>
            <a
              href="#guide"
              className="btn-outline px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full text-center">

              Download Planning Guide
            </a>
          </div>

          {/* Trust indicators */}
          <div className="anim-fade delay-600 mt-14 flex items-center gap-10 flex-wrap">
            {[
            { num: '35+', label: 'Years of Service' },
            { num: '3,800+', label: 'Families Guided' },
            { num: '24/7', label: 'Always Available' }]?.
            map((stat) =>
            <div key={stat?.label} className="flex flex-col">
                <span className="font-serif text-2xl font-semibold text-slate leading-none">{stat?.num}</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-slate/40 mt-1 font-medium">{stat?.label}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}