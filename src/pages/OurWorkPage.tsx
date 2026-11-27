import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Zap,
  Maximize2,
  X,
  Info,
  CalendarCheck,
  Camera,
} from 'lucide-react';
import {
  PROJECT_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  GalleryCategory,
  ProjectShowcaseItem,
} from '../data/projects';
import { SEOHead } from '../components/SEOHead';

export const OurWorkPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<ProjectShowcaseItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PROJECT_GALLERY_ITEMS;
    return PROJECT_GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <SEOHead
        title="Our Work & Project Gallery | Sri Ramalingeshwara Plumbing & Electric Services Inc"
        description="Explore plumbing work, pipe fitting, bathroom plumbing, water tank installation, shower installation, electrical installation, wiring and repairs, and home maintenance capabilities."
        path="/our-work"
      />

      {/* Header */}
      <section className="bg-[#071D62] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-4">
              Our Work
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Plumbing &amp; Electrical Work Gallery
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed">
              Browse our core plumbing and electrical project categories across Nagaram and
              Hyderabad.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency Banner */}
      <section className="bg-amber-50 border-b border-amber-200 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-amber-900">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong>Gallery Notice:</strong> Cards below show structured service-scope
            previews across our 8 project categories. We do not present stock photos as
            completed company work; actual on-site photographs will appear here as they are
            uploaded.
          </span>
        </div>
      </section>

      {/* Filter Bar + Grid */}
      <section className="py-14 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'All'
                  ? 'bg-[#071D62] text-white shadow-sm'
                  : 'bg-white text-[#172033] border border-slate-200 hover:border-[#1247A5]'
              }`}
            >
              All Categories ({PROJECT_GALLERY_ITEMS.length})
            </button>
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#F36B21] text-white shadow-sm'
                    : 'bg-white text-[#172033] border border-slate-200 hover:border-[#F36B21]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                {/* Visual Preview Area */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative group text-left w-full aspect-[16/10] bg-gradient-to-br from-[#071D62] to-[#1247A5] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21]"
                >
                  {item.isActualProjectPhoto && item.imageSrc ? (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-corporate-grid">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 text-white text-[11px] font-bold">
                          <Camera className="w-3.5 h-3.5 text-[#F36B21]" />
                          Service Scope Preview
                        </span>
                        <span className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center">
                          {item.trade === 'Plumbing' ? (
                            <Droplets className="w-5 h-5 text-sky-300" />
                          ) : (
                            <Zap className="w-5 h-5 text-[#F36B21]" />
                          )}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                          {item.category}
                        </p>
                        <p className="text-base font-extrabold text-white mt-0.5">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs font-semibold opacity-90 group-hover:opacity-100">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Preview
                  </span>
                </button>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="px-2.5 py-1 rounded-full bg-[#F5F7FA] text-[#1247A5] text-xs font-bold">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {item.isActualProjectPhoto ? 'On-Site Photo' : 'Awaiting Site Photo'}
                      </span>
                    </div>
                    <h2 className="text-lg font-extrabold text-[#071D62] mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={`/book?category=${item.trade}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F36B21] hover:underline"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Book Similar Work
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="text-xs font-bold text-[#071D62] hover:text-[#1247A5] cursor-pointer"
                    >
                      Open Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="relative bg-gradient-to-br from-[#071D62] to-[#1247A5] text-white p-8">
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {lightboxItem.isActualProjectPhoto && lightboxItem.imageSrc ? (
                <img
                  src={lightboxItem.imageSrc}
                  alt={lightboxItem.title}
                  className="w-full max-h-80 object-contain rounded-xl mb-4"
                />
              ) : (
                <div className="py-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold mb-3">
                    <Camera className="w-3.5 h-3.5 text-[#F36B21]" />
                    Service Scope Showcase (Actual Site Photo Pending)
                  </span>
                  <h3 className="text-2xl font-extrabold">{lightboxItem.title}</h3>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1247A5] text-xs font-bold">
                  {lightboxItem.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F36B21] text-xs font-bold">
                  {lightboxItem.trade}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lightboxItem.summary}
              </p>
              <p className="text-xs text-slate-500 bg-[#F5F7FA] p-3.5 rounded-xl border border-slate-200">
                {lightboxItem.scopeDetails}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/book?category=${lightboxItem.trade}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white text-sm font-bold"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book This Service
                </Link>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
