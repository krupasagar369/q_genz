"use client";

import { motion } from 'framer-motion';
import {
  Users,
  FileClock,
  Crown,
  Megaphone,
  PenTool,
  BarChart3,
  Mail,
  Share2,
  FileText,
  Clapperboard,
  Palette,
  UserSearch,
  Users2,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { TALENT_SERVICES, EMPOWERMENT_SERVICES, ENQUIRE_EVENT, type ServiceItem } from '@/data';
import { SectionLabel } from './ui';

const TALENT_ICONS = [Users, FileClock, Crown];
const EMPOWER_ICONS = [Megaphone, PenTool, BarChart3];
const BULLET_ICONS: (typeof Mail)[][] = [
  [Mail, Share2, FileText],
  [Share2, Clapperboard, Palette],
  [UserSearch, Users2, TrendingUp],
];

function ServiceRow({
  service,
  index,
  icon,
  bullets,
}: {
  service: ServiceItem;
  index: number;
  icon: typeof Users;
  bullets?: (typeof Mail)[];
}) {
  const reversed = index % 2 === 1;
  const Icon = icon;
  const enquire = () =>
    window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: service.name }));

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className={`service-row group grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-lg shadow-xl shadow-navy/10 ${
          reversed ? 'lg:pl-0' : ''
        }`}
      >
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute left-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-cloud/95 text-royal shadow-md backdrop-blur transition-colors duration-300 group-hover:bg-cyan2 group-hover:text-navy">
          <Icon className="h-6 w-6" />
        </span>
      </div>

      <div>
        <h4 className="text-2xl font-bold">{service.name}</h4>
        <p className="mt-3 leading-relaxed">{service.description}</p>
        {service.bullets && bullets && (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {service.bullets.map((b, bi) => {
              const BIcon = bullets[bi] ?? Mail;
              return (
                <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-cyan2/15 text-royal">
                    <BIcon className="h-3.5 w-3.5" />
                  </span>
                  {b}
                </li>
              );
            })}
          </ul>
        )}
        <a
          href="#contact"
          onClick={enquire}
          data-service={service.name}
          className="enquire-btn mt-7 inline-flex items-center gap-2 rounded-md border-2 border-navy px-6 py-2.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-royal hover:bg-royal hover:text-white"
        >
          Enquire Now
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-cloud pt-10 pb-0 sm:pt-14">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 pb-12 sm:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Our Solutions</SectionLabel>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-[2.75rem]">
            Empowering Talent. Accelerating Business.
          </h2>
        </div>
        <h3 className="mt-10 text-center text-2xl font-bold sm:text-3xl">Talent Sourcing Solutions</h3>
        <div className="service-list mt-8 space-y-10 sm:space-y-14">
          {TALENT_SERVICES.map((s, i) => (
            <ServiceRow key={s.name} service={s} index={i} icon={TALENT_ICONS[i]} />
          ))}
        </div>
      </div>
      <div className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-8xl px-5 sm:px-8">
          <h3 className="text-center text-2xl font-bold sm:text-3xl">Business Empowerment Services</h3>
          <div className="service-list mt-8 space-y-10 sm:space-y-14">
            {EMPOWERMENT_SERVICES.map((s, i) => (
              <ServiceRow key={s.name} service={s} index={i} icon={EMPOWER_ICONS[i]} bullets={BULLET_ICONS[i]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}