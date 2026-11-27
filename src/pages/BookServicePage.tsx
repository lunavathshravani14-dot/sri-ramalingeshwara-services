import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { SEOHead } from '../components/SEOHead';

export const BookServicePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const serviceParam = searchParams.get('service') || '';

  const initialCategory: 'Plumbing' | 'Electrical' =
    categoryParam === 'Electrical' ? 'Electrical' : 'Plumbing';

  return (
    <>
      <SEOHead
        title="Book a Service | Sri Ramalingeshwara Plumbing & Electric Services Inc"
        description="Book a plumber or electrician in Nagaram, Hyderabad. Schedule your appointment via WhatsApp directly with Krishna at 9912959409."
        path="/book"
      />

      <section className="bg-[#071D62] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-3">
            Appointment Booking
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Schedule Your Plumbing or Electrical Service
          </h1>
          <p className="mt-3 text-blue-100/90 max-w-2xl">
            Select your service, enter your Nagaram / Hyderabad address, and send your
            request directly via WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <BookingForm
                initialCategory={initialCategory}
                initialService={serviceParam}
              />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#071D62] text-white rounded-3xl p-7 shadow-lg space-y-5">
                <h2 className="text-xl font-extrabold">Need Immediate Assistance?</h2>
                <p className="text-sm text-blue-100/90 leading-relaxed">
                  Speak directly with <strong>{BUSINESS_INFO.contactPerson}</strong> for
                  urgent leaks, pipe bursts, MCB tripping, or scheduling questions.
                </p>

                <div className="space-y-3 pt-1">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white font-bold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Sri Ramalingeshwara Plumbing & Electric Services! I need quick assistance.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Direct WhatsApp Chat
                  </a>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-3 text-xs text-blue-100">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                    <span>{BUSINESS_INFO.fullAddress}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                    <span>
                      Appointment confirmation is provided directly by{' '}
                      {BUSINESS_INFO.contactPerson} after reviewing your request.
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
