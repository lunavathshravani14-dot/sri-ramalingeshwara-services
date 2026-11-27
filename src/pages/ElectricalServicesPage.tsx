import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  Cable,
  Wrench,
  ToggleRight,
  Lightbulb,
  Fan,
  ShieldCheck,
  PlugZap,
  CircuitBoard,
  SearchCheck,
  CalendarCheck,
  Check,
  MessageCircle,
} from 'lucide-react';
import { ELECTRICAL_SERVICES, ElectricalService } from '../data/electricalServices';
import { buildWhatsAppUrl } from '../data/business';
import { SEOHead } from '../components/SEOHead';

const ICON_MAP: Record<ElectricalService['iconName'], React.ComponentType<{ className?: string }>> = {
  Zap,
  Cable,
  Wrench,
  ToggleRight,
  Lightbulb,
  Fan,
  ShieldCheck,
  PlugZap,
  CircuitBoard,
  SearchCheck,
};

export const ElectricalServicesPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Electrical Services in Nagaram, Hyderabad | Sri Ramalingeshwara Services"
        description="Safe and reliable electrical services in Nagaram, Hyderabad: Electrical Installation, Wiring, Switch & Socket Repairs, Lighting, Fan Repairs, MCB & Distribution Board Services."
        path="/electrical-services"
      />

      {/* Page Header */}
      <section className="bg-[#071D62] text-white py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-4">
              Electrical Division
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Electrical Services in Nagaram, Hyderabad
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed">
              Practical, safety-focused electrical installation, wiring, MCB distribution
              board servicing, and troubleshooting for homes and local businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {ELECTRICAL_SERVICES.map((service, index) => {
              const Icon = ICON_MAP[service.iconName] || Zap;
              const whatsappUrl = buildWhatsAppUrl(
                `Hello Sri Ramalingeshwara Plumbing & Electric Services! I need help with ${service.name}.`
              );

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                  className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs hover:shadow-lg hover:border-[#F36B21]/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="w-13 h-13 rounded-2xl bg-[#071D62] text-[#F36B21] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F36B21] text-xs font-bold">
                        {service.shortTag}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-[#071D62] mb-2.5">
                      {service.name}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#172033] font-medium"
                        >
                          <Check className="w-4 h-4 text-[#F36B21] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                    <Link
                      to={`/book?category=Electrical&service=${encodeURIComponent(service.name)}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white text-sm font-bold transition-colors"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Book Now
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F5F7FA] hover:bg-emerald-50 text-[#071D62] border border-slate-200 hover:border-emerald-300 text-sm font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
