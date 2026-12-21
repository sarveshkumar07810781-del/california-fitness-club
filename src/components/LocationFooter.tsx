import { Clock, MapPin, Phone } from 'lucide-react';
import { CLUB_INFO, buildQuickWhatsAppUrl } from '../data/clubData';
import { BrandMark, WhatsAppIcon } from './Icons';

export function LocationFooter() {
  return (
    <>
      <footer className="bg-[#0B1120] border-t border-slate-800/90 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Club Identity */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <BrandMark className="w-10 h-10 shrink-0" />
                <div>
                  <p className="font-display font-bold text-base tracking-wider text-white">
                    CALIFORNIA FITNESS CLUB
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Al Nahda 2, Dubai, UAE
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-[#94A3B8] leading-relaxed max-w-sm">
                Premier strength floor, indoor temperature-controlled swimming
                pool, group conditioning, and certified personal coaching open
                daily until midnight.
              </p>
            </div>

            {/* Address & Opening Hours */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Dubai Location</span>
                </div>
                <address className="not-italic text-sm text-slate-300 leading-relaxed">
                  {CLUB_INFO.address}
                </address>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Opening Hours</span>
                </div>
                <p className="text-sm text-slate-200 font-medium">
                  {CLUB_INFO.hours}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                  Morning, afternoon, and late-night training sessions available
                  every day of the week.
                </p>
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-1">
                Direct Reception
              </p>
              <a
                href={CLUB_INFO.phoneHref}
                className="inline-flex items-center justify-center lg:justify-start gap-2.5 px-4 py-3 text-sm font-semibold text-white bg-[#1F2937] hover:bg-slate-700 border border-slate-700/80 rounded-lg transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                {CLUB_INFO.phoneDisplay}
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center lg:justify-start gap-2.5 px-4 py-3 text-sm font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Developer Credit */}
          <div className="mt-14 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
            <p>© {new Date().getFullYear()} California Fitness Club Dubai. All rights reserved.</p>
            <p className="tracking-wide text-slate-400">
              Website Designed by{' '}
              <span className="font-medium text-slate-200">PK Web Studio</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (bottom-right) */}
      <a
        href={buildQuickWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with California Fitness Club on WhatsApp"
        className="fixed bottom-5 right-5 z-40 group flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 hover:scale-105 hover:bg-[#20bd5a] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon className="w-7 h-7" />
        <span className="pointer-events-none hidden sm:block absolute right-16 bg-[#1F2937] text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-700 whitespace-nowrap opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 shadow-lg">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}
