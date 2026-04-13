'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
      { threshold: 0.1 }
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-slate overflow-hidden"
      id="contact"
    >
      {/* Decorative background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-coral/8" />
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-coral/6" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border border-sage/10" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(224,122,95,0.05) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: Main CTA ── */}
          <div>
            <div className="anim-fade-slide delay-100 flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-coral/40" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-coral/80 font-medium">
                We're Here to Help
              </span>
            </div>

            <div className="anim-fade-slide delay-200">
              <h2 className="font-serif text-display-sm text-sand leading-tight mb-6">
                You Don't Need to Navigate This{' '}
                <span className="italic text-coral-light">On Your Own.</span>
              </h2>
            </div>

            <div className="anim-fade-slide delay-300">
              <p className="text-[15px] text-sand/55 leading-relaxed font-light mb-12">
                Our care coordinators are available at any hour to guide you through each step — from initial arrangements to the gathering that follows. No pressure, only compassionate support.
              </p>
            </div>

            <div className="anim-fade-slide delay-400 flex flex-col sm:flex-row gap-4 mb-14">
              <a
                href="tel:+18001234567"
                className="btn-primary inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full"
              >
                <Icon name="PhoneIcon" size={14} className="text-white" />
                Call (800) 123-4567
              </a>
              <a
                href="mailto:care@heritage.com"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full border border-sand/15 text-sand/70 hover:border-coral/40 hover:text-coral transition-all duration-300"
              >
                <Icon name="EnvelopeIcon" size={14} className="text-current" />
                Send a Message
              </a>
            </div>

            {/* Office info */}
            <div className="anim-fade delay-500 grid grid-cols-2 gap-6">
              {[
                { icon: 'MapPinIcon', label: 'Visit Us', value: '1520 Memorial Drive\nChicago, IL 60614' },
                { icon: 'ClockIcon', label: 'Always Available', value: '24/7 Support Line\nBy appointment' },
              ].map((item) => (
                <div key={item.label} className="flex gap-3">
                  <Icon name={item.icon as 'MapPinIcon'} size={16} className="text-coral/50 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-sand/35 font-medium mb-1">{item.label}</p>
                    <p className="text-[13px] text-sand/60 font-light leading-relaxed whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Family Guide Download ── */}
          <div
            id="guide"
            className="anim-fade-slide delay-300 bg-sand/[0.06] border border-coral/15 rounded-3xl p-10 lg:p-12"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-coral/15 flex items-center justify-center">
                <Icon name="DocumentTextIcon" size={18} className="text-coral" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-coral/80 font-medium">Complimentary Resource</p>
                <p className="text-sm text-sand/60 font-light">Memorial Planning Guide</p>
              </div>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl text-sand mb-4 leading-tight">
              What to Prepare. What to Consider. How to Create a{' '}
              <span className="italic text-coral-light">Meaningful Tribute.</span>
            </h3>

            <p className="text-[13px] text-sand/50 leading-relaxed font-light mb-8">
              A comprehensive 20-page guide prepared by our care coordinators — covering advance planning, necessary documentation, veteran benefits, gathering arrangements, and involving your community.
            </p>

            {/* Features */}
            <ul className="space-y-3 mb-10">
              {[
                'Advance planning checklist',
                'Veteran benefits and honors guide',
                'Gathering coordination tips',
                'Writing a meaningful remembrance',
                'Questions for your coordinator',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-coral/50 flex-shrink-0" />
                  <span className="text-[13px] text-sand/55 font-light">{item}</span>
                </li>
              ))}
            </ul>

            {/* Email form */}
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full bg-sand/8 border border-sand/15 rounded-full px-6 py-4 text-sm text-sand placeholder:text-sand/25 focus:outline-none focus:border-coral/50 transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-full flex items-center justify-center gap-3"
                >
                  <Icon name="ArrowDownTrayIcon" size={14} className="text-white" />
                  Download the Guide
                </button>
                <p className="text-[11px] text-sand/25 text-center font-light">
                  No obligation. Unsubscribe at any time.
                </p>
              </form>
            ) : (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-coral/15 flex items-center justify-center mx-auto mb-4">
                  <Icon name="CheckIcon" size={20} className="text-coral" />
                </div>
                <p className="font-serif text-xl text-sand mb-2">Thank You</p>
                <p className="text-[13px] text-sand/50 font-light">
                  Your guide is being prepared. We're here whenever you need us.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}