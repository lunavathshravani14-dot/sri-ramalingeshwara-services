import React from 'react';
import { motion } from 'framer-motion';
import { ListChecks, CalendarCheck, MessageSquare, CheckCheck } from 'lucide-react';

const STEPS = [
  {
    step: 'STEP 1',
    title: 'Choose Your Service.',
    description:
      'Browse our 22 plumbing services or 10 electrical service categories and select what your home or business needs.',
    icon: ListChecks,
  },
  {
    step: 'STEP 2',
    title: 'Book an Appointment.',
    description:
      'Fill in your address, preferred date and time, and submit your booking request directly via WhatsApp.',
    icon: CalendarCheck,
  },
  {
    step: 'STEP 3',
    title: 'Discuss Your Requirements.',
    description:
      'Krishna reviews your issue, discusses requirements and schedule details, and confirms your visit.',
    icon: MessageSquare,
  },
  {
    step: 'STEP 4',
    title: 'Get Your Plumbing or Electrical Work Completed.',
    description:
      'Receive dependable, safe, and clean workmanship on site until the issue is properly resolved.',
    icon: CheckCheck,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F36B21]/10 text-[#F36B21] text-xs font-bold uppercase tracking-wider mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071D62] tracking-tight">
            Simple 4-Step Service Booking
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            From selecting a service to getting the work completed cleanly, our booking
            process keeps everything straightforward.
          </p>
        </div>

        <div className="relative">
          {/* Desktop timeline connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-slate-200"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative flex flex-col items-start lg:items-center lg:text-center bg-[#F5F7FA] lg:bg-transparent p-6 lg:p-0 rounded-2xl border border-slate-200/70 lg:border-0"
                >
                  <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#071D62] text-white flex items-center justify-center shadow-md mb-5 border-4 border-white">
                    <Icon className="w-8 h-8 text-[#F36B21]" />
                    <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-[#F36B21] text-white text-xs font-extrabold flex items-center justify-center shadow">
                      {idx + 1}
                    </span>
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase text-[#1247A5] mb-1.5">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#071D62] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
