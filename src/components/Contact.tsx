"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe2,
  Send,
  CheckCircle2,
  Loader2,
  Mail,
  Linkedin,
} from 'lucide-react';
import { SERVICE_OPTIONS, ENQUIRE_EVENT, type ServiceOption } from '@/data';
import { Logo, SectionLabel } from './ui';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: ServiceOption | '';
  message: string;
  consent: boolean;
}

const EMPTY: FormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  service: '',
  message: '',
  consent: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      if (SERVICE_OPTIONS.includes(service as ServiceOption)) {
        setForm((f) => ({ ...f, service: service as ServiceOption }));
        setErrors((er) => ({ ...er, service: undefined }));
      }
    };
    window.addEventListener(ENQUIRE_EVENT, handler);
    return () => window.removeEventListener(ENQUIRE_EVENT, handler);
  }, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.company.trim()) next.company = 'Please enter your company name.';
    if (!form.email.trim()) next.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.country.trim()) next.country = 'Please enter your country.';
    if (!form.service) next.service = 'Please select the service you require.';
    if (!form.message.trim()) next.message = 'Please tell us about your requirements.';
    else if (form.message.trim().length < 10) next.message = 'Please provide a little more detail.';
    if (!form.consent) next.consent = 'Please confirm you agree to be contacted.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;
    setSubmitting(true);
    try {
      // Backend integration point: send `form` to the QGENZ DESIGN enquiry endpoint.
      // No endpoint is configured; retain the entered details.
      setSubmitted(true);

    } finally {
      setSubmitting(false);
    }
  };

  const field =
    'w-full rounded-md border bg-white px-4 py-3 text-sm text-navy placeholder:text-slate2/60 outline-none transition-colors focus:border-royal focus:ring-2 focus:ring-royal/20';

  const fieldClass = (hasError: boolean) =>
    `${field} ${hasError ? 'border-red-400' : 'border-navy-100'}`;

  const err = (msg?: string) =>
    msg ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
        {msg}
      </p>
    ) : null;

  return (
    <section id="contact" className="bg-cloud py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Let&rsquo;s Connect</SectionLabel>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-[2.75rem]">
            Your Next Opportunity Starts Here.
          </h2>
          <p className="mt-4 leading-relaxed">
            Whether you are looking for specialized talent, strategic business solutions or
            professional collaboration, connect with QGENZ DESIGN to discuss your requirements.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative overflow-hidden rounded-lg bg-navy p-9 text-cloud shadow-xl shadow-navy/20">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="contact-circuit" width="90" height="90" patternUnits="userSpaceOnUse">
                    <path d="M0 45 H30 L45 30 H90 M45 0 V30 M45 45 V90" stroke="#00C9F5" strokeWidth="1" fill="none" />
                    <circle cx="45" cy="45" r="2.5" fill="#00C9F5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#contact-circuit)" />
              </svg>

              <div className="relative">
            <Logo dark />
              <p className="mt-6 text-sm leading-relaxed text-cloud/85">
                QGENZ DESIGN connects businesses with exceptional talent and strategic business
                solutions across Semiconductors, Embedded Systems, IT and Digital Technologies,
                Generative AI, Finance and Insurance.
              </p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.3em] text-cyan2">
                Engineer. Empower. Evolve.
              </p>

              {/* global network illustration */}
              <div className="mt-10 flex items-center justify-center">
                <div className="relative inline-flex h-44 w-44 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-cyan2/25" />
                  <span className="absolute inset-4 rounded-full border border-cyan2/20" />
                  <span className="absolute inset-8 rounded-full border border-cyan2/15" />
                  <Globe2 className="h-16 w-16 text-cyan2" />
                  {[
                    { top: '8%', left: '46%' },
                    { top: '32%', left: '84%' },
                    { top: '68%', left: '78%' },
                    { top: '86%', left: '40%' },
                    { top: '48%', left: '10%' },
                  ].map((pos, i) => (
                    <span
                      key={i}
                      className="absolute h-2 w-2 rounded-full bg-royal-200"
                      style={{ top: pos.top, left: pos.left, animation: `qgenz-pulse 2.4s ease-in-out ${i * 0.45}s infinite` }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-10 space-y-3 border-t border-white/10 pt-7">
                <p className="text-sm font-semibold text-white">Connect With Us</p>
                <p className="text-xs leading-relaxed text-cloud/70">
                  Official contact details will be published here once available. In the meantime,
                  use the enquiry form and the QGENZ DESIGN team will respond to your requirements.
                </p>
                <div className="flex gap-3 pt-2">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-cloud/50"
                    title="LinkedIn link available once the official URL is provided"
                  >
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-cloud/50"
                    title="Email address available once the official address is provided"
                  >
                    <Mail className="h-4 w-4" />
                  </span>
                </div>
              </div>
              </div>
            </div>
          </motion.div>

          {/* Right column — form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-lg border border-navy-100 bg-white p-7 shadow-xl shadow-navy/5 sm:p-10"
            >
              {submitted && (
                <div className="mb-7 flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  <p className="text-sm text-amber-900">
                    Your enquiry has not been sent. The contact service is not connected yet. Your details remain in the form.
                  </p>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-navy">
                    Full Name <span className="text-royal">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => set('fullName', e.target.value)}
                    aria-invalid={!!errors.fullName}
                    className={fieldClass(!!errors.fullName)}
                    placeholder="Jane Smith"
                  />
                  {err(errors.fullName)}
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-navy">
                    Company Name <span className="text-royal">*</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(e) => set('company', e.target.value)}
                    aria-invalid={!!errors.company}
                    className={fieldClass(!!errors.company)}
                    placeholder="Your organization"
                  />
                  {err(errors.company)}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
                    Email Address <span className="text-royal">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    className={fieldClass(!!errors.email)}
                    placeholder="you@company.com"
                  />
                  {err(errors.email)}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className={fieldClass(false)}
                    placeholder="+1 555 000 0000"
                  />
                </div>
                <div>
                  <label htmlFor="country" className="mb-1.5 block text-sm font-semibold text-navy">
                    Country <span className="text-royal">*</span>
                  </label>
                  <input
                    id="country"
                    type="text"
                    autoComplete="country-name"
                    value={form.country}
                    onChange={(e) => set('country', e.target.value)}
                    aria-invalid={!!errors.country}
                    className={fieldClass(!!errors.country)}
                    placeholder="United States"
                  />
                  {err(errors.country)}
                </div>
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-navy">
                    Service Required <span className="text-royal">*</span>
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => set('service', e.target.value as ServiceOption)}
                    aria-invalid={!!errors.service}
                    className={fieldClass(!!errors.service)}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {err(errors.service)}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
                    Message <span className="text-royal">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    className={`${fieldClass(!!errors.message)} resize-y`}
                    placeholder="Tell us about your talent or business requirements..."
                  />
                  {err(errors.message)}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="consent" className="flex items-start gap-3 text-sm">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      aria-invalid={!!errors.consent}
                      className="mt-0.5 h-4 w-4 rounded border-navy-200 text-royal focus:ring-royal/30"
                    />
                    <span>
                      I agree to be contacted by QGENZ DESIGN regarding my enquiry.{' '}
                      <span className="text-royal">*</span>
                    </span>
                  </label>
                  {err(errors.consent)}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-navy px-8 py-4 text-sm font-bold text-white shadow-lg shadow-navy/25 transition-all hover:-translate-y-0.5 hover:bg-royal disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Your Enquiry...
                  </>
                ) : (
                  <>
                    Send Your Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
