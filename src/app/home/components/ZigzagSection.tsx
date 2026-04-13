'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ZigzagSectionProps {
  id?: string;
  reverse?: boolean;
  background?: 'alt' | 'sand' | 'white';
  testimonial: {
    quote: string;
    name: string;
    relation: string;
    detail: string;
  };
  service: {
    tag: string;
    title: string;
    description: string;
    features: string[];
    image: string;
    imageAlt: string;
  };
  showCta?: boolean;
}

export default function ZigzagSection({
  id,
  reverse = false,
  background = 'sand',
  testimonial,
  service,
  showCta = false,
}: ZigzagSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.anim-fade-slide, .anim-fade');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('animate');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  const bgClass =
    background === 'alt' ? 'zigzag-alt'
      : background === 'white' ? 'bg-white' : 'zigzag-sand';

  const TestimonialPanel = (
    <div className="relative flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16 lg:py-24">
      <div className="max-w-lg">
        {/* Opening quote mark — decorative */}
        <div className="font-serif text-8xl leading-none text-coral/25 select-none mb-2 anim-fade delay-100">
          ❝
        </div>

        <blockquote className="anim-fade-slide delay-200">
          <p className="font-serif text-xl md:text-2xl lg:text-3xl italic leading-relaxed text-slate mb-8">
            {testimonial.quote}
          </p>
        </blockquote>

        <div className="anim-fade-slide delay-300 flex items-center gap-4 mb-10">
          <div className="w-8 h-px bg-coral" />
          <div>
            <p className="text-sm font-semibold text-slate">{testimonial.name}</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-slate/50 mt-0.5">{testimonial.relation}</p>
          </div>
        </div>

        <div className="anim-fade delay-400 bg-coral-pale/40 border-l-2 border-coral/40 rounded-r-xl px-5 py-4">
          <p className="text-[13px] text-slate/65 leading-relaxed font-light italic">
            {testimonial.detail}
          </p>
        </div>
      </div>
    </div>
  );

  const ServicePanel = (
    <div className="relative flex flex-col h-full">
      {/* Image */}
      <div className="image-zoom flex-shrink-0 h-64 md:h-80 lg:h-[420px]">
        <AppImage
          src={service.image}
          alt={service.imageAlt}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate/40 to-transparent pointer-events-none" />
      </div>

      {/* Text */}
      <div className="flex-1 bg-slate px-8 md:px-10 lg:px-12 py-10 lg:py-14">
        <div className="anim-fade-slide delay-100 mb-5">
          <span className="service-tag">{service.tag}</span>
        </div>

        <div className="anim-fade-slide delay-200">
          <h3 className="font-serif text-2xl md:text-3xl text-sand mb-5 leading-tight">
            {service.title}
          </h3>
        </div>

        <div className="anim-fade-slide delay-300">
          <p className="text-[14px] text-sand/60 leading-relaxed font-light mb-8">
            {service.description}
          </p>
        </div>

        <ul className="anim-fade delay-400 space-y-3">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <div className="w-4 h-4 rounded-full border border-coral/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name="CheckIcon" size={10} variant="solid" className="text-coral" />
              </div>
              <span className="text-[13px] text-sand/65 font-light">{feature}</span>
            </li>
          ))}
        </ul>

        {showCta && (
          <div className="anim-fade delay-500 mt-10">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-3 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full"
            >
              Arrange a Consultation
              <Icon name="ArrowRightIcon" size={14} className="text-white" />
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`${bgClass} overflow-hidden`}
    >
      <div className="accent-divider-full opacity-30" />
      <div className={`grid grid-cols-1 lg:grid-cols-2 ${reverse ? 'lg:[direction:rtl]' : ''}`}>
        <div className={`${reverse ? 'lg:[direction:ltr]' : ''}`}>
          {reverse ? ServicePanel : TestimonialPanel}
        </div>
        <div className={`${reverse ? 'lg:[direction:ltr]' : ''}`}>
          {reverse ? TestimonialPanel : ServicePanel}
        </div>
      </div>
      <div className="accent-divider-full opacity-30" />
    </section>
  );
}