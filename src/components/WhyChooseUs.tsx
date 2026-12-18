"use client";
import { motion } from 'framer-motion';
import {
  Focus,
  UserCheck,
  Layers,
  Cpu,
  Blocks,
  Handshake,
} from 'lucide-react';
import { VALUE_PROPS } from '@/data';
import { SectionLabel, CircuitPath } from './ui';

const ICONS = [Focus, UserCheck, Layers, Cpu, Blocks, Handshake];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      {/* circuit-inspired pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="circuit" width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M0 60 H40 L60 40 H120 M60 0 V40 M60 60 V120 M60 60 H120"
              stroke="#00C9F5"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="60" cy="60" r="3" fill="#00C9F5" />
            <circle cx="60" cy="0" r="2" fill="#00C9F5" />
            <circle cx="0" cy="60" r="2" fill="#00C9F5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>

      <CircuitPath className="absolute right-0 top-10 hidden w-1/2 lg:block" duration={8} />
      <CircuitPath className="absolute bottom-10 left-0 hidden w-1/2 lg:block" duration={9} delay={2} stroke="#0057D9" />

      <div className="relative mx-auto max-w-8xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel dark>The QGENZ Advantage</SectionLabel>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
            Built Around Your Business. Focused on Your Future.
          </h2>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUE_PROPS.map((prop, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative rounded-lg border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-all duration-300 hover:border-cyan2/50 hover:bg-white/[0.07]"
              >
                <span className="pointer-events-none absolute right-6 top-6 font-display text-4xl font-extrabold text-white/[0.06] transition-colors group-hover:text-cyan2/20">
                  0{i + 1}
                </span>
                <motion.span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-royal text-white transition-colors duration-300 group-hover:bg-cyan2 group-hover:text-navy"
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-lg font-bold text-white">{prop.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cloud/75">{prop.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
