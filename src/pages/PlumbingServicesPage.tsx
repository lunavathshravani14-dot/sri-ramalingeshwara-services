import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Wrench,
  ShowerHead,
  Droplet,
  Pipette,
  Bath,
  Flame,
  Waves,
  Trees,
  ShieldAlert,
  Gauge,
  Cylinder,
  Trash2,
  Settings,
  CalendarCheck,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  PLUMBING_SERVICES,
  PLUMBING_CATEGORIES,
  PlumbingCategory,
  PlumbingService,
} from '../data/plumbingServices';
import { buildWhatsAppUrl } from '../data/business';
import { SEOHead } from '../components/SEOHead';

const ICON_MAP: Record<PlumbingService['iconName'], React.ComponentType<{ className?: string }>> = {
  Search,
  Wrench,
  ShowerHead,
  Droplet,
  Pipette,
  Bath,
  Flame,
  Waves,
  Trees,
  ShieldAlert,
  Gauge,
  Cylinder,
  Trash2,
  Settings,
};

export const PlumbingServicesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PlumbingCategory>('All');

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PLUMBING_SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory;
      const matchesQuery =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SEOHead
        title="Plumbing Services in Nagaram, Hyderabad | Sri Ramalingeshwara Services"
        description="Complete 22 plumbing services in Nagaram, Hyderabad: Plumbing Leak Detection, Pipe Repair, Shower & Tap Installation, Water Tank Repair, Drain Cleaning, Sump Pump & Sewer services."
        path="/plumbing-services"
      />

      {/* Page Header */}
      <section className="bg-[#071D62] text-white py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-4">
              Plumbing Division &bull; 22 Services
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Plumbing Services in Nagaram, Hyderabad
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed">
              Explore all 22 residential and commercial plumbing services—from leak
              detection and pipe repairs to bathroom fixtures, sump pumps, and overhead
              water tank maintenance.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="py-8 bg-[#F5F7FA] border-b border-slate-200 sticky top-[72px] sm:top-[80px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search for a plumbing service"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a plumbing service..."
                className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-white border border-slate-200 text-sm text-[#172033] shadow-2xs focus:outline-none focus:border-[#1247A5] focus:ring-2 focus:ring-[#1247A5]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-sm font-semibold text-slate-600">
              Showing <span className="text-[#071D62] font-bold">{filteredServices.length}</span>{' '}
              of {PLUMBING_SERVICES.length} services
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#071D62] text-white shadow-sm'
                  : 'bg-white text-[#172033] border border-slate-200 hover:border-[#1247A5]'
              }`}
            >
              All Services ({PLUMBING_SERVICES.length})
            </button>
            {PLUMBING_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#F36B21] text-white shadow-sm'
                    : 'bg-white text-[#172033] border border-slate-200 hover:border-[#F36B21]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plumbing Cards Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 px-6 rounded-3xl bg-[#F5F7FA] border border-slate-200">
              <p className="text-lg font-bold text-[#071D62]">
                No plumbing services matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search or choosing &ldquo;All Services&rdquo; to view
                all 22 plumbing solutions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 px-6 py-2.5 rounded-xl bg-[#071D62] text-white text-sm font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => {
                const Icon = ICON_MAP[service.iconName] || Wrench;
                const whatsappEnquiryUrl = buildWhatsAppUrl(
                  `Hello Sri Ramalingeshwara Plumbing & Electric Services! I would like to enquire about ${service.name}.`
                );

                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.25) }}
                    className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-[#1247A5]/40 transition-all"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-[#F5F7FA] border border-slate-200 text-[#1247A5] flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1247A5] text-[11px] font-bold uppercase tracking-wide">
                          {service.category}
                        </span>
                      </div>

                      <h2 className="text-lg font-extrabold text-[#071D62] mb-2.5">
                        {service.name}
                      </h2>

                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                      <Link
                        to={`/book?category=Plumbing&service=${encodeURIComponent(service.name)}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white text-xs font-bold transition-colors"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        Book This Service
                      </Link>
                      <a
                        href={whatsappEnquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F7FA] hover:bg-emerald-50 text-[#071D62] hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                        WhatsApp
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
