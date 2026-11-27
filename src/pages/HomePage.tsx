import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  CalendarCheck,
  ShieldCheck,
  Award,
  CheckCircle2,
  Droplets,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import heroPlumber from '../assets/hero-plumber.jpg';
import heroElectrician from '../assets/hero-electrician.jpg';
import { BUSINESS_INFO } from '../data/business';
import { PLUMBING_SERVICES } from '../data/plumbingServices';
import { ELECTRICAL_SERVICES } from '../data/electricalServices';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { HowItWorks } from '../components/HowItWorks';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { BookingForm } from '../components/BookingForm';
import { SEOHead } from '../components/SEOHead';
import { SRLogo } from '../components/SRLogo';

export const HomePage: React.FC = () => {
  const [activeTrade, setActiveTrade] = useState<'both' | 'plumbing' | 'electrical'>('both');

  return (
    <>
      <SEOHead
        title="Sri Ramalingeshwara Plumbing & Electric Services Inc | Nagaram, Hyderabad"
        description="Your Trusted Partner for Plumbing & Electrical Solutions in Nagaram, Hyderabad. Quality Service, Safe Connections, Lasting Trust. Call 9912959409."
        path="/"
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#071D62] via-[#0B2A7E] to-[#1247A5] text-white">
        <div className="absolute inset-0 bg-corporate-grid opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              {/* Brand Emblem & Trust Pill */}
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
                <SRLogo variant="light" showWordmark={false} className="scale-75 -my-2 -ml-1" />
                <span className="text-xs sm:text-sm font-semibold text-blue-100">
                  Nagaram, Hyderabad &bull; {BUSINESS_INFO.contactPerson}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.15] tracking-tight text-white">
                Your Trusted Partner for Plumbing &amp; Electrical Solutions
              </h1>

              <p className="text-sm sm:text-base font-bold tracking-wide uppercase text-[#F36B21]">
                Quality Service | Safe Connections | Lasting Trust
              </p>

              <p className="text-base sm:text-lg text-blue-100/95 leading-relaxed max-w-xl">
                From plumbing leaks and pipe repairs to electrical installations and
                maintenance, we provide reliable solutions for your home and business.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
                >
                  <CalendarCheck className="w-5 h-5" />
                  Book a Service
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#071D62] hover:bg-blue-50 font-extrabold text-sm sm:text-base shadow-lg transition-all"
                >
                  <Phone className="w-5 h-5 text-[#F36B21]" />
                  Call Now: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              {/* Trust Badges & Satisfaction Indicators */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15">
                  <Award className="w-4 h-4 text-[#F36B21] shrink-0" />
                  <span className="text-xs font-semibold text-white">Quality Service</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15">
                  <ShieldCheck className="w-4 h-4 text-[#F36B21] shrink-0" />
                  <span className="text-xs font-semibold text-white">Safe Connections</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-[#F36B21] shrink-0" />
                  <span className="text-xs font-semibold text-white">Reliable Service</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15">
                  <Sparkles className="w-4 h-4 text-[#F36B21] shrink-0" />
                  <span className="text-xs font-semibold text-white">Customer Focused</span>
                </div>
              </div>
            </motion.div>

            {/* Right Split-Screen Composition with Animated Trade Transition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6 space-y-4"
            >
              {/* Interactive Trade Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/15">
                <button
                  type="button"
                  onClick={() => setActiveTrade('both')}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTrade === 'both'
                      ? 'bg-white text-[#071D62] shadow-sm'
                      : 'text-blue-100 hover:text-white'
                  }`}
                >
                  Dual Expertise
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTrade('plumbing')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTrade === 'plumbing'
                      ? 'bg-[#1247A5] text-white shadow-sm ring-1 ring-white/30'
                      : 'text-blue-100 hover:text-white'
                  }`}
                >
                  <Droplets className="w-3.5 h-3.5 text-sky-300" />
                  Plumbing
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTrade('electrical')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTrade === 'electrical'
                      ? 'bg-[#F36B21] text-white shadow-sm'
                      : 'text-blue-100 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  Electrical
                </button>
              </div>

              {/* Split-Screen Visual Cards */}
              <div className="relative flex flex-col sm:flex-row gap-3 h-auto sm:h-[420px] rounded-3xl overflow-hidden bg-[#071D62] p-2 border border-white/20 shadow-2xl">
                {/* Left: Plumbing */}
                <motion.div
                  layout
                  animate={{
                    flex: activeTrade === 'plumbing' ? 2.2 : activeTrade === 'electrical' ? 0.8 : 1,
                    opacity: activeTrade === 'electrical' ? 0.72 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className="relative min-h-[210px] sm:min-h-full rounded-2xl overflow-hidden group"
                >
                  <img
                    src={heroPlumber}
                    alt="Professional plumber working on pipe fittings in Nagaram Hyderabad"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D62]/90 via-[#071D62]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1247A5] text-white text-[11px] font-bold mb-1.5">
                      <Droplets className="w-3 h-3 text-sky-300" />
                      Plumbing Solutions
                    </span>
                    <p className="text-sm font-bold text-white leading-snug">
                      Leak Detection, Pipe Repair &amp; Fixture Installation
                    </p>
                  </div>
                </motion.div>

                {/* Right: Electrical */}
                <motion.div
                  layout
                  animate={{
                    flex: activeTrade === 'electrical' ? 2.2 : activeTrade === 'plumbing' ? 0.8 : 1,
                    opacity: activeTrade === 'plumbing' ? 0.72 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className="relative min-h-[210px] sm:min-h-full rounded-2xl overflow-hidden group"
                >
                  <img
                    src={heroElectrician}
                    alt="Professional electrician performing MCB and electrical installation in Nagaram Hyderabad"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D62]/90 via-[#071D62]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F36B21] text-white text-[11px] font-bold mb-1.5">
                      <Zap className="w-3 h-3" />
                      Electrical Solutions
                    </span>
                    <p className="text-sm font-bold text-white leading-snug">
                      Wiring, MCB Boards, Lighting &amp; Safe Connections
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES OVERVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1247A5]/10 text-[#1247A5] text-xs font-bold uppercase tracking-wider mb-3">
              Our Core Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071D62] tracking-tight">
              Complete Plumbing &amp; Electrical Care Under One Roof
            </h2>
            <p className="mt-4 text-slate-600">
              Serving homes, apartments, and commercial properties across Nagaram and
              Hyderabad with structured service categories.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Plumbing Overview Card */}
            <div className="rounded-3xl border border-slate-200 bg-[#F5F7FA] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#1247A5] text-white flex items-center justify-center shadow-sm">
                    <Droplets className="w-7 h-7 text-sky-200" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white text-[#1247A5] text-xs font-bold border border-blue-200">
                    22 Dedicated Services
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#071D62] mb-3">
                  Plumbing Services
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  From urgent leak detection and pipe repairs to complete bathroom
                  installations, water tanks, sump pumps, and drain cleaning.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {PLUMBING_SERVICES.slice(0, 8).map((srv) => (
                    <div
                      key={srv.id}
                      className="flex items-center gap-2 text-sm text-[#172033] bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1247A5] shrink-0" />
                      <span className="truncate font-medium">{srv.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/plumbing-services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071D62] hover:bg-[#1247A5] text-white text-sm font-bold transition-colors"
                >
                  Explore All 22 Plumbing Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Electrical Overview Card */}
            <div className="rounded-3xl border border-slate-200 bg-[#F5F7FA] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#F36B21] text-white flex items-center justify-center shadow-sm">
                    <Zap className="w-7 h-7" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white text-[#F36B21] text-xs font-bold border border-orange-200">
                    10 Service Categories
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#071D62] mb-3">
                  Electrical Services
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Safe electrical connections, concealed or surface wiring, switch &amp;
                  socket repairs, lighting, fan installations, MCB boards, and troubleshooting.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {ELECTRICAL_SERVICES.slice(0, 8).map((srv) => (
                    <div
                      key={srv.id}
                      className="flex items-center gap-2 text-sm text-[#172033] bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F36B21] shrink-0" />
                      <span className="truncate font-medium">{srv.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/electrical-services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white text-sm font-bold transition-colors"
                >
                  Explore Electrical Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <HowItWorks />
      <TestimonialsSection />

      {/* HOME BOOKING SECTION */}
      <section id="book-service" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>
    </>
  );
};
