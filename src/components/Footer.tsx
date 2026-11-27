import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, User, ArrowUpRight } from 'lucide-react';
import { SRLogo } from './SRLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071D62] text-white pt-16 pb-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="space-y-4">
            <SRLogo variant="light" />
            <p className="text-sm text-blue-100/90 leading-relaxed">
              Reliable residential and commercial plumbing and electrical solutions in
              Nagaram, Hyderabad. Focused on quality workmanship, safe connections, and
              lasting customer trust.
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F36B21]">
              {BUSINESS_INFO.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-base font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-blue-100/90">
              <li>
                <Link to="/" className="hover:text-[#F36B21] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F36B21] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/plumbing-services" className="hover:text-[#F36B21] transition-colors">
                  Plumbing Services (22)
                </Link>
              </li>
              <li>
                <Link to="/electrical-services" className="hover:text-[#F36B21] transition-colors">
                  Electrical Services (10)
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="hover:text-[#F36B21] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#F36B21] transition-colors">
                  Book a Service
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F36B21] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-base font-bold text-white mb-4">Popular Services</h3>
            <ul className="space-y-2.5 text-sm text-blue-100/90">
              <li>
                <Link
                  to="/book?category=Plumbing&service=Plumbing%20Leak%20Detection"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  Plumbing Leak Detection
                </Link>
              </li>
              <li>
                <Link
                  to="/book?category=Plumbing&service=Plumbing%20Pipe%20Repair"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  Plumbing Pipe Repair
                </Link>
              </li>
              <li>
                <Link
                  to="/book?category=Plumbing&service=Water%20Tank%20Installation"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  Water Tank Installation
                </Link>
              </li>
              <li>
                <Link
                  to="/book?category=Plumbing&service=Drain%20Cleaning"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  Drain Cleaning &amp; Sewer Repair
                </Link>
              </li>
              <li>
                <Link
                  to="/book?category=Electrical&service=MCB%20and%20Distribution%20Board%20Services"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  MCB &amp; Distribution Board
                </Link>
              </li>
              <li>
                <Link
                  to="/book?category=Electrical&service=Electrical%20Wiring"
                  className="hover:text-[#F36B21] transition-colors"
                >
                  Electrical Wiring &amp; Repairs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-bold text-white mb-4">Contact Details</h3>
            <ul className="space-y-3 text-sm text-blue-100/90">
              <li className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <span>
                  Contact Person: <strong className="text-white">{BUSINESS_INFO.contactPerson}</strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#F36B21] transition-colors font-medium"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppUrl(
                    'Hello Sri Ramalingeshwara Plumbing & Electric Services! I would like to enquire about a service.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F36B21] transition-colors font-medium"
                >
                  WhatsApp: {BUSINESS_INFO.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#F36B21] hover:underline"
                  >
                    View on Google Maps
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/80">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Serving Nagaram &amp; Hyderabad, Telangana</p>
        </div>
      </div>
    </footer>
  );
};
