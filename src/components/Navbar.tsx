import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, CalendarCheck, Menu, X, MapPin } from 'lucide-react';
import { SRLogo } from './SRLogo';
import { BUSINESS_INFO } from '../data/business';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Plumbing Services', to: '/plumbing-services' },
  { label: 'Electrical Services', to: '/electrical-services' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle corporate utility bar */}
      <div className="bg-[#071D62] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-100">
            <MapPin className="w-3.5 h-3.5 text-[#F36B21]" />
            <span>H.No. 10-130, Road No. 4, Ravindra Nagar Colony, Nagaram, Hyderabad - 500083</span>
          </div>
          <div className="flex items-center gap-4 text-blue-100">
            <span>Contact: <strong className="text-white">{BUSINESS_INFO.contactPerson}</strong></span>
            <span className="text-blue-400">|</span>
            <span>Quality Service | Safe Connections | Lasting Trust</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-slate-200/80 ${
          scrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20">
            {/* Brand Logo */}
            <Link
              to="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1247A5] rounded-lg"
            >
              <SRLogo />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-[#F36B21] bg-[#F5F7FA]'
                        : 'text-[#172033] hover:text-[#1247A5] hover:bg-[#F5F7FA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-[#071D62] border border-[#071D62]/20 bg-[#F5F7FA] hover:bg-[#071D62] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F36B21]" />
                CALL NOW
              </a>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-[#F36B21] hover:bg-[#d95814] shadow-sm transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                BOOK A SERVICE
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2.5 rounded-lg text-[#071D62] hover:bg-[#F5F7FA] border border-slate-200 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#071D62] text-white'
                        : 'text-[#172033] hover:bg-[#F5F7FA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4 mt-3 border-t border-slate-200 grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-[#071D62] bg-[#F5F7FA] border border-slate-200"
                >
                  <Phone className="w-4 h-4 text-[#F36B21]" />
                  CALL NOW
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-white bg-[#F36B21]"
                >
                  <CalendarCheck className="w-4 h-4" />
                  BOOK SERVICE
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
