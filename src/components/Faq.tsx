"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS } from '@/data';
import { SectionLabel } from './ui';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <SectionLabel>Frequently Asked Questions</SectionLabel>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
            Answers to Help You Get Started
          </h2>
        </div>

        <div className="mt-14 space-y-3.5">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
                className={`overflow-hidden rounded-lg border transition-colors duration-300 ${
                  isOpen ? 'border-royal/40 bg-white shadow-lg shadow-navy/5' : 'border-navy-100 bg-white/70 hover:border-royal/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <h3 className={`text-base font-semibold sm:text-lg ${isOpen ? 'text-royal' : 'text-navy'}`}>
                    {faq.q}
                  </h3>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen ? 'rotate-45 bg-royal text-white' : 'bg-navy-50 text-navy'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-6 pb-6 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
