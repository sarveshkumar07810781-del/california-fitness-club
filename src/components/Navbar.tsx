import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './Icons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Programs', href: '#programs' },
  { label: 'Free Trial', href: '#free-trial' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#111827]/95 backdrop-blur-md border-b border-slate-800/90 shadow-lg shadow-black/25'
          : 'bg-gradient-to-b from-[#111827]/90 via-[#111827]/60 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[72px]">
          {/* Zone 1: Brand Logo */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
          >
            <BrandMark className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-[13px] sm:text-[15px] tracking-wider text-white whitespace-nowrap">
                CALIFORNIA FITNESS CLUB
              </span>
              <span className="text-[11px] font-medium text-[#94A3B8] tracking-wide mt-1 whitespace-nowrap">
                Al Nahda, Dubai
              </span>
            </div>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#38BDF8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#free-trial"
              className="px-5 py-2.5 text-sm font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm shadow-[#38BDF8]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#38BDF8]"
            >
              Book Free Trial
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111827] border-t border-slate-800 px-4 pb-6 pt-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-base font-medium text-slate-200 hover:text-[#38BDF8] hover:bg-slate-800/60 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#free-trial"
              onClick={handleLinkClick}
              className="mt-3 text-center px-5 py-3.5 text-sm font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors"
            >
              Book Free Trial
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
