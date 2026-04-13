'use client';

import React from 'react';

const SERVICES = [
  'Veteran Memorial Services',
  'Custom Tribute Programs',
  'Gathering Coordination',
  'Memorial Stationery Design',
  'Pre-Arrangement Planning',
  'Grief Support Programs',
  'Cultural & Religious Services',
  'Digital Memorial Pages',
];

export default function TrustBar() {
  return (
    <div className="bg-slate/[0.97] py-4 overflow-hidden border-y border-coral/15">
      <div className="flex whitespace-nowrap animate-marquee-slow">
        {[...SERVICES, ...SERVICES]?.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 mx-8 text-[11px] font-medium uppercase tracking-[0.2em] text-sand/55"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-coral/60 flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}