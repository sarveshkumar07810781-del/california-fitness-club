import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CLUB_INFO, QUICK_STATS, buildQuickWhatsAppUrl } from '../data/clubData';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#111827] pt-[72px]"
    >
      {/* Full-bleed Hero Background with Subtle Zoom Animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!heroImgError ? (
          <img
            src={CLUB_INFO.heroImage}
            alt="California Fitness Club luxury strength floor overlooking the illuminated indoor swimming pool in Al Nahda, Dubai"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="w-full h-full object-cover object-center animate-hero-zoom"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0C4A6E]/50" />
        )}
        {/* Measured contrast scrims ensuring >= 4.5:1 text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/78 to-[#111827]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-[#111827]/50" />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-16 sm:py-24">
        <div className="max-w-3xl">
          {/* Location & Hours Kicker */}
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38BDF8] mb-6 tracking-wide">
            <MapPin className="w-4 h-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
            <span>Al Nahda, Dubai</span>
            <span className="text-slate-500" aria-hidden="true">•</span>
            <span className="text-slate-200">Open Daily Until 12 AM</span>
          </div>

          <h1
            className="font-display font-extrabold text-white tracking-tight leading-[1.08] text-[clamp(2.15rem,4.8vw,3.9rem)] uppercase"
            style={{ textWrap: 'balance' }}
          >
            Elevate Your Fitness at{' '}
            <span className="text-[#38BDF8]">California Fitness Club</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            State-of-the-art strength equipment, indoor swimming pool, group
            classes, and certified personal trainers in the heart of Al Nahda,
            Dubai.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#free-trial"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-all duration-150 shadow-lg shadow-[#38BDF8]/15 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#38BDF8]"
            >
              Claim 1-Day Free Trial
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={buildQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold text-white border border-slate-400/50 hover:border-[#38BDF8] hover:text-[#38BDF8] bg-[#111827]/45 backdrop-blur-sm rounded-lg transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width Quick Stats Strip */}
      <div className="relative z-10 border-t border-slate-800/80 bg-[#111827]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.value}
                className="py-5 sm:py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-baseline sm:items-start sm:flex-col justify-between gap-2"
              >
                <span className="font-display font-bold text-xl sm:text-2xl text-white tabular-nums tracking-tight">
                  {stat.value}
                </span>
                <div className="text-right sm:text-left">
                  <p className="text-sm font-medium text-[#38BDF8]">{stat.label}</p>
                  <p className="text-xs text-[#94A3B8] hidden sm:block mt-0.5">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
