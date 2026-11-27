import React from 'react';
import { MessageSquareQuote, Info } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1247A5]/10 text-[#1247A5] text-xs font-bold uppercase tracking-wider mb-3">
              Customer Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071D62] tracking-tight">
              Customer Testimonials
            </h2>
            <p className="mt-3 text-slate-600">
              Dedicated space ready to showcase verified Google Reviews from customers in
              Nagaram and Hyderabad.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 shadow-2xs">
            <Info className="w-4 h-4 text-[#1247A5] shrink-0" />
            <span>Demo placeholders shown until verified Google Reviews are connected.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-7 border border-dashed border-slate-300 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                    {item.placeholderLabel}
                  </span>
                  <MessageSquareQuote className="w-5 h-5 text-[#1247A5]/50 shrink-0" />
                </div>

                <p className="text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#071D62]">{item.customerLabel}</p>
                  <p className="text-xs text-slate-500">{item.area}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5F7FA] text-[#1247A5]">
                  {item.serviceType}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
