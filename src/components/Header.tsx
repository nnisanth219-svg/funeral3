'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Services', href: '#memorials' },
    { label: 'Stories', href: '#veterans' },
    { label: 'Philosophy', href: '#traditions' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur border-b border-coral/15 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-8xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <AppLogo
            text="Heritage"
            size={28}
            className="text-slate"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links?.map((link) => (
            <a
              key={link?.label}
              href={link?.href}
              className="text-[12px] font-medium uppercase tracking-[0.12em] text-slate/60 hover:text-coral transition-colors duration-300"
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#guide"
            className="text-[12px] font-medium uppercase tracking-[0.1em] text-slate/50 hover:text-slate transition-colors duration-300"
          >
            Planning Guide
          </a>
          <a
            href="#contact"
            className="btn-primary px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] rounded-full"
          >
            Arrange a Consultation
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-slate transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>
      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="nav-blur border-t border-coral/15 px-6 py-6 flex flex-col gap-4">
          {links?.map((link) => (
            <a
              key={link?.label}
              href={link?.href}
              onClick={() => setMenuOpen(false)}
              className="text-[12px] font-medium uppercase tracking-[0.12em] text-slate/60 hover:text-coral transition-colors"
            >
              {link?.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-primary px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] rounded-full text-center mt-2"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </header>
  );
}