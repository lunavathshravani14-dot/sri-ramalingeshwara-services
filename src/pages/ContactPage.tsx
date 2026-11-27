import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  User,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { SEOHead } from '../components/SEOHead';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Service Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    const normalized = cleanPhone.startsWith('91') && cleanPhone.length === 12
      ? cleanPhone.slice(2)
      : cleanPhone;

    if (!name.trim() || !/^[6-9]\d{9}$/.test(normalized) || !message.trim()) {
      setError('Please enter your name, a valid 10-digit mobile number, and your enquiry.');
      return;
    }

    setError('');
    const waText = [
      'Hello Sri Ramalingeshwara Plumbing & Electric Services!',
      '',
      `Enquiry Type: ${subject}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    setSentNotice(true);
    window.open(buildWhatsAppUrl(waText), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Sri Ramalingeshwara Plumbing & Electric Services Inc"
        description="Contact Krishna at 9912959409 for plumbing and electrical services in Ravindra Nagar Colony, Nagaram, Hyderabad, Telangana - 500083."
        path="/contact"
      />

      {/* Header */}
      <section className="bg-[#071D62] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-4">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Get in Touch With Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100/90 max-w-2xl">
            Call, message on WhatsApp, or visit us in Nagaram, Hyderabad for dependable
            plumbing and electrical services.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Business Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-[#071D62]">
                    {BUSINESS_INFO.name}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F36B21] mt-1">
                    {BUSINESS_INFO.tagline}
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] text-[#1247A5] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">
                        Contact Person
                      </p>
                      <p className="font-bold text-[#071D62] text-base">
                        {BUSINESS_INFO.contactPerson}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] text-[#F36B21] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">
                        Phone Number
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-bold text-[#071D62] text-base hover:text-[#F36B21] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] text-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">
                        WhatsApp Number
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Sri Ramalingeshwara Plumbing & Electric Services! I have a question.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#071D62] text-base hover:text-[#25D366] transition-colors"
                      >
                        {BUSINESS_INFO.whatsappNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] text-[#1247A5] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">
                        Business Address
                      </p>
                      <address className="not-italic text-slate-700 leading-relaxed font-medium">
                        {BUSINESS_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] text-[#F36B21] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase">
                        Business Hours
                      </p>
                      <p className="font-bold text-[#071D62] text-sm">
                        {BUSINESS_INFO.hoursDisplay}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {BUSINESS_INFO.lunchBreak}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#071D62] hover:bg-[#1247A5] text-white text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F36B21]" />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Sri Ramalingeshwara Plumbing & Electric Services! I would like to enquire about your services.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>

            {/* Business Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs">
                <h2 className="text-2xl font-extrabold text-[#071D62] mb-2">
                  Send a Business Enquiry
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Have a residential or commercial plumbing/electrical question? Send your
                  enquiry directly to Krishna on WhatsApp.
                </p>

                {sentNotice && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      WhatsApp opened with your enquiry message. Please press{' '}
                      <strong>Send</strong> in WhatsApp to complete your message.
                    </span>
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleEnquirySubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-sm font-semibold text-[#071D62] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contactPhone"
                        className="block text-sm font-semibold text-[#071D62] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contactSubject"
                      className="block text-sm font-semibold text-[#071D62] mb-1.5"
                    >
                      Enquiry Subject
                    </label>
                    <select
                      id="contactSubject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] text-sm"
                    >
                      <option value="General Service Enquiry">General Service Enquiry</option>
                      <option value="Plumbing Estimate / Inspection">
                        Plumbing Estimate / Inspection
                      </option>
                      <option value="Electrical Estimate / Inspection">
                        Electrical Estimate / Inspection
                      </option>
                      <option value="Commercial / Apartment Maintenance">
                        Commercial / Apartment Maintenance
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-sm font-semibold text-[#071D62] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white font-bold text-sm shadow-sm cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Send Enquiry via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Location & Google Maps Section (Address-based query only) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#071D62]">
                  Service Location: Nagaram, Hyderabad
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {BUSINESS_INFO.fullAddress}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#071D62] hover:bg-[#1247A5] text-white text-sm font-bold transition-colors shrink-0"
              >
                Open Directions in Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F7FA]">
              <iframe
                title="Sri Ramalingeshwara Plumbing & Electric Services Inc Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
