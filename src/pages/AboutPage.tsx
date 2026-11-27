import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Handshake, ShieldCheck, CalendarCheck, Phone } from 'lucide-react';
import heroPlumber from '../assets/hero-plumber.jpg';
import heroElectrician from '../assets/hero-electrician.jpg';
import { BUSINESS_INFO } from '../data/business';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { HowItWorks } from '../components/HowItWorks';
import { SEOHead } from '../components/SEOHead';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Us | Sri Ramalingeshwara Plumbing & Electric Services Inc"
        description="Reliable Solutions. Quality Work. Lasting Trust. Learn about Sri Ramalingeshwara Plumbing & Electric Services Inc in Nagaram, Hyderabad."
        path="/about"
      />

      {/* Hero Header */}
      <section className="bg-[#071D62] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21] text-white text-xs font-bold uppercase tracking-wider mb-4">
              About Us
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Reliable Solutions. Quality Work. Lasting Trust.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-100/90 leading-relaxed">
              Sri Ramalingeshwara Plumbing &amp; Electric Services Inc provides plumbing and
              electrical solutions with a focus on quality workmanship, reliable service
              and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* About Our Business */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#1247A5]/10 text-[#1247A5] text-xs font-bold uppercase tracking-wider">
                About Our Business
              </span>
              <h2 className="text-3xl font-extrabold text-[#071D62] tracking-tight">
                Dedicated Local Service in Nagaram, Hyderabad
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Based in Ravindra Nagar Colony, Nagaram, Hyderabad,{' '}
                <strong>{BUSINESS_INFO.name}</strong> supports homeowners, apartments, and
                local commercial establishments with both everyday repairs and complete new
                installations across plumbing and electrical trades.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Led by <strong>{BUSINESS_INFO.contactPerson}</strong>, every job starts
                with listening carefully to your requirement, inspecting the root cause of
                the issue, and delivering clean, durable work without shortcuts.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white text-sm font-bold transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book a Service
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5F7FA] hover:bg-slate-200 text-[#071D62] text-sm font-bold border border-slate-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F36B21]" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[4/5]">
                <img
                  src={heroPlumber}
                  alt="Plumbing pipe fitting and valve maintenance"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[4/5] mt-8">
                <img
                  src={heroElectrician}
                  alt="Electrical MCB distribution board inspection"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Mission, Commitment, Service Quality */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
            <div className="rounded-2xl bg-[#F5F7FA] p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-[#071D62] text-white flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#F36B21]" />
              </div>
              <h3 className="text-xl font-extrabold text-[#071D62] mb-3">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To make dependable plumbing and electrical support easily accessible across
                Nagaram and Hyderabad through clear communication, timely visits, and neat
                workmanship.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F7FA] p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-[#1247A5] text-white flex items-center justify-center mb-5">
                <Handshake className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-extrabold text-[#071D62] mb-3">Our Commitment</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We commit to honest problem assessment, transparent work scope discussion,
                and respectful care for your property on every service visit.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F7FA] p-8 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-[#F36B21] text-white flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-extrabold text-[#071D62] mb-3">
                Our Service Quality
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every pipe joint is checked for seepage and every electrical connection is
                tested for safe operation before we consider the job complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <HowItWorks />
    </>
  );
};
