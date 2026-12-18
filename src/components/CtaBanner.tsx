"use client";
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CircuitPath } from './ui';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-royal-700 py-20 sm:py-24" aria-label="Call to action">
      <div className="absolute inset-0 bg-linear-to-br from-navy via-royal-700 to-navy" aria-hidden="true" />
      <CircuitPath className="absolute left-0 top-8 w-full opacity-70" duration={7} />
      <CircuitPath className="absolute bottom-8 left-0 w-full opacity-50" duration={9} delay={2.5} stroke="#0057D9" />

      {/* energy glow */}
      <div
        className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan2/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-royal/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl"
        >
          The Future Begins With the Right Connection.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl leading-relaxed text-cloud/85"
        >
          Find exceptional talent, strengthen your business capabilities and explore new
          opportunities with QGENZ DESIGN.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mt-9"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-md bg-cyan2 px-8 py-4 text-sm font-bold text-navy shadow-xl shadow-cyan2/30 transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            Let&rsquo;s Build the Future Together
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.35em] text-cyan2">
            Engineer. Empower. Evolve.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
