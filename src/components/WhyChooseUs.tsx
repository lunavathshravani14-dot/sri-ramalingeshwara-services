import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Wrench,
  Smile,
} from 'lucide-react';

const REASONS = [
  {
    title: 'Quality Service',
    description:
      'Careful attention to every fitting, joint, and circuit using durable materials and proven installation methods.',
    icon: Award,
    accent: 'text-[#1247A5] bg-blue-50',
  },
  {
    title: 'Reliable Service',
    description:
      'Dependable support for both urgent household repairs and planned residential or commercial maintenance.',
    icon: CheckCircle2,
    accent: 'text-[#F36B21] bg-orange-50',
  },
  {
    title: 'Safe Connections',
    description:
      'Clean electrical terminations, proper insulation, and leak-free plumbing joints designed around everyday safety.',
    icon: ShieldCheck,
    accent: 'text-[#1247A5] bg-blue-50',
  },
  {
    title: 'Timely Response',
    description:
      'Clear appointment scheduling with direct communication from Krishna so you know when your technician arrives.',
    icon: Clock,
    accent: 'text-[#F36B21] bg-orange-50',
  },
  {
    title: 'Professional Workmanship',
    description:
      'Neat, tidy execution with respect for your home or workspace and thorough post-service checks.',
    icon: Wrench,
    accent: 'text-[#1247A5] bg-blue-50',
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Transparent communication about requirements and scope of work so every job earns your lasting trust.',
    icon: Smile,
    accent: 'text-[#F36B21] bg-orange-50',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#071D62]/10 text-[#071D62] text-xs font-bold uppercase tracking-wider mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071D62] tracking-tight">
            Built Around Service Quality &amp; Safe Workmanship
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Every plumbing and electrical visit in Nagaram and Hyderabad is handled with
            care, transparency, and practical expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${reason.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#071D62] mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
