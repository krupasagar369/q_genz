"use client";
import { motion } from 'framer-motion';
import { Cpu, Network, TrendingUp } from 'lucide-react';
import { IMAGES } from '@/data';
import { SectionLabel } from './ui';

const PRINCIPLES = [
  {
    icon: Cpu,
    title: 'Engineer',
    description: 'Develop innovative, purposeful solutions aligned with business objectives and technical requirements.',
  },
  {
    icon: Network,
    title: 'Integrate',
    description: 'Seamlessly connect talent, technology and business strategies to deliver effective, integrated solutions.',
  },
  {
    icon: TrendingUp,
    title: 'Scale',
    description: 'Enable sustainable business growth, expand organizational capabilities and unlock new market opportunities.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cloud pt-16 pb-8 sm:pt-20 sm:pb-10">
      {/* semiconductor-inspired background */}
      <svg
        className="pointer-events-none absolute -right-24 top-16 h-[480px] w-[480px] opacity-[0.06]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <rect x="40" y="40" width="120" height="120" rx="8" stroke="#202A44" strokeWidth="2" />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <line x1={55 + i * 18} y1="10" x2={55 + i * 18} y2="40" stroke="#202A44" strokeWidth="2" />
            <line x1={55 + i * 18} y1="160" x2={55 + i * 18} y2="190" stroke="#202A44" strokeWidth="2" />
            <line x1="10" y1={55 + i * 18} x2="40" y2={55 + i * 18} stroke="#202A44" strokeWidth="2" />
            <line x1="160" y1={55 + i * 18} x2="190" y2={55 + i * 18} stroke="#202A44" strokeWidth="2" />
          </g>
        ))}
      </svg>

      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Asymmetric image composition */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-lg shadow-2xl shadow-navy/20">
              <img
                src={IMAGES.aboutMain}
                alt="QGENZ DESIGN consultants collaborating with a client team in a modern office"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute -bottom-10 -right-4 hidden w-64 overflow-hidden rounded-lg border-8 border-cloud shadow-xl sm:block lg:-right-10"
            >
              <img
                src={IMAGES.aboutSecondary}
                alt="Technician soldering a circuit board, illustrating technical recruitment expertise"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <div
              className="absolute -left-6 -top-6 h-24 w-24 rounded-sm border-2 border-royal/30"
              aria-hidden="true"
            />
            <div className="absolute -left-2 -top-2 h-24 w-24 bg-cyan2/15" aria-hidden="true" />
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <SectionLabel>About QGENZ Design</SectionLabel>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-[2.75rem]">
              Connecting Top Talent. Accelerating Business Growth.
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p>
                QGENZ DESIGN specializes in connecting businesses with skilled professionals through personalized talent sourcing and strategic business solutions.
              </p>
              <p>
                Our core services include permanent staffing, contract staffing, executive search, digital marketing, content creation and market research.
              </p>
              <p>
                We aim to help organizations identify professionals who align with their technical
                requirements, organizational culture and long-term business objectives.
              </p>
              <p>
                Beyond recruitment, our business empowerment services support organizations in
                strengthening their digital presence, creating engaging content and gaining valuable
                market insights.
              </p>
              <p>
                Our team focuses on understanding your hiring needs and business objectives, connecting you with relevant talent and delivering tailored business support.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Brand principles */}
        <div className="brand-principles mt-14 sm:mt-16 grid gap-6 sm:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-lg border border-navy-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-royal to-cyan2 transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-navy text-cyan2 transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


