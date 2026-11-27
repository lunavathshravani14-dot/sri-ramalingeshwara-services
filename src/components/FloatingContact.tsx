import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const FloatingContact: React.FC = () => {
  const whatsappLink = buildWhatsAppUrl(
    'Hello Sri Ramalingeshwara Plumbing & Electric Services! I would like to book a service.'
  );

  return (
    <>
      {/* Desktop / Tablet Floating Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp (919912959409)"
          className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-bold">WhatsApp</span>
        </a>

        <a
          href={BUSINESS_INFO.phoneHref}
          aria-label="Call 9912959409"
          title="Call Krishna: 9912959409"
          className="group flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#d95814] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Phone className="w-5 h-5" />
          <span className="text-sm font-bold">Call Now</span>
        </a>
      </div>

      {/* Mobile Bottom Contact Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(7,29,98,0.1)] px-3 py-2.5">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#071D62] text-white font-bold text-sm shadow-sm active:scale-[0.99] transition-transform"
          >
            <Phone className="w-4 h-4 text-[#F36B21]" />
            CALL NOW
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-sm active:scale-[0.99] transition-transform"
          >
            <MessageCircle className="w-4 h-4" />
            WHATSAPP
          </a>
        </div>
      </div>
    </>
  );
};
