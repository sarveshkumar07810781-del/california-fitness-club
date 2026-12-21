import { useState } from 'react';
import {
  Activity,
  Dumbbell,
  Flame,
  ShieldCheck,
  UserCheck,
  Waves,
} from 'lucide-react';
import { FACILITIES, type FacilityItem } from '../data/clubData';

const FACILITY_ICONS: Record<string, typeof Waves> = {
  'indoor-pool': Waves,
  'strength-zone': Dumbbell,
  'cardio-arena': Activity,
  'personal-trainers': UserCheck,
  'sauna-lockers': Flame,
  'ladies-friendly': ShieldCheck,
};

function FacilityCard({ item }: { item: FacilityItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = FACILITY_ICONS[item.id] ?? Dumbbell;

  return (
    <article className="group bg-[#1F2937] border border-slate-700/70 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1.5 hover:border-[#38BDF8]/50 hover:shadow-xl hover:shadow-black/30">
      {/* Visual Media Slot (4:3) */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#161E2E]">
        {item.imageUrl && !imgFailed ? (
          <>
            <img
              src={item.imageUrl}
              alt={item.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937] via-transparent to-transparent opacity-65" />
          </>
        ) : (
          /* Intentional architectural graphic for Ladies-Friendly / fallback slot */
          <div className="relative w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#162235] via-[#1B283C] to-[#0E334D]/80 overflow-hidden">
            {/* Subtle architectural arc geometry */}
            <svg
              viewBox="0 0 400 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full opacity-35 transition-transform duration-500 group-hover:scale-105"
              aria-hidden="true"
            >
              <circle cx="320" cy="40" r="140" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx="320" cy="40" r="190" stroke="#94A3B8" strokeOpacity="0.2" strokeWidth="1" />
              <path
                d="M-20 225C60 190 140 260 220 225C300 190 360 220 430 195"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M-20 250C60 215 140 285 220 250C300 215 360 245 430 220"
                stroke="#94A3B8"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </svg>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center mb-4">
                <Icon className="w-8 h-8 text-[#38BDF8]" aria-hidden="true" />
              </div>
              <p className="font-display font-semibold text-sm tracking-wider uppercase text-slate-200">
                Respectful · Private · Welcoming
              </p>
              <p className="mt-1.5 text-xs text-[#94A3B8] max-w-[240px]">
                Thoughtfully designed comfort zones and supportive coaching for women
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <span className="text-xs font-medium tracking-wide text-[#38BDF8]">
            {item.category}
          </span>
          <Icon className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
        </div>

        <h3 className="font-display font-bold text-lg text-white leading-snug">
          {item.title}
        </h3>

        <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed flex-1">
          {item.description}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-300">
          <span>{item.highlights[0]}</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span>{item.highlights[1]}</span>
        </div>
      </div>
    </article>
  );
}

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-20 sm:py-28 bg-[#111827] reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#38BDF8] mb-3">
              Club Facilities &amp; Amenities
            </p>
            <h2
              className="font-display font-bold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Everything Built for Consistent Results Under One Roof
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-relaxed">
            Step inside our 13th-floor Al Nahda club—engineered with imported
            commercial equipment, an indoor temperature-controlled pool, and
            calm recovery suites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => (
            <FacilityCard key={facility.id} item={facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
