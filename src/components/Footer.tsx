import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="bg-slate text-sand/75 border-t border-coral/12">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-14">
        {/* Main footer content */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
          {/* Left: Logo + tagline */}
          <div className="max-w-xs">
            <AppLogo
              text="Heritage"
              size={32}
              className="text-sand mb-3"
            />
            <p className="text-sm font-light leading-relaxed text-sand/50 mt-3">
              Creating memorial experiences as unique as the lives they honor.<br />
              Serving families with compassion since 1987.
            </p>
            <div className="accent-divider mt-6" />
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-x-10 gap-y-3 lg:justify-end">
            <a href="#memorials" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Services</a>
            <a href="#veterans" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Stories</a>
            <a href="#guide" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Planning Guide</a>
            <a href="#contact" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Contact</a>
            <a href="#" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Privacy</a>
            <a href="#" className="text-[12px] font-medium uppercase tracking-[0.12em] text-sand/40 hover:text-coral transition-colors duration-300">Terms</a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-8 border-t border-coral/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-sand/25 font-medium">
            © 2026 Heritage Memorial Services. All rights reserved.
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-sand/25 font-medium">
            Licensed · Bonded · Committed to Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}