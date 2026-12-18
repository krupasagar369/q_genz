"use client";
import { motion } from 'framer-motion';
import {
  Microchip,
  CircuitBoard,
  MonitorSmartphone,
  BrainCircuit,
  Landmark,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { INDUSTRIES } from '@/data';
import { SectionLabel } from './ui';

const ICONS = [Microchip, CircuitBoard, MonitorSmartphone, BrainCircuit, Landmark, ShieldCheck];

export default function Industries() {
  return (
    <section id="industries" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Industry Expertise</SectionLabel>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-[2.75rem]">
            Specialized Talent for a Rapidly Evolving World
          </h2>
          <p className="mt-4 leading-relaxed">
            From semiconductor recruitment services to generative AI recruitment, we connect
            organizations with professionals who power technology-driven industries.
          </p>
        </div>

        <p className="mt-6 text-center text-sm font-medium text-royal sm:hidden">Swipe to explore industries →</p><div className="industry-grid mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={industry.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-lg bg-navy shadow-lg shadow-navy/10"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-navy via-navy/40 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="relative -mt-10 p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-cyan2 text-navy shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cloud/80">
                    {industry.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan2 opacity-80 transition-all hover:gap-2.5 hover:opacity-100"
                  >
                    Discuss Your Requirements
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-royal to-cyan2 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
