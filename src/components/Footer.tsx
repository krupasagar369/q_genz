"use client";
import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, SERVICE_OPTIONS } from '@/data';
import { Logo } from './ui';

export default function Footer() {
  return (
    <footer className="relative bg-navy-700 text-cloud/75">
      <div className="mx-auto max-w-8xl px-5 py-16 sm:px-8">
        <div className="footer-grid grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-5 text-sm leading-relaxed">
              QGENZ DESIGN connects businesses with top talent and supports growth through staffing, executive search, digital marketing, content creation and market research.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-cyan2">
              Engineer. Empower. Evolve.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-block text-sm transition-colors hover:text-cyan2"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {SERVICE_OPTIONS.filter((s) => s !== 'General Enquiry').map((s) => (
                <li key={s}>
                  <a href="#services" className="inline-block text-sm transition-colors hover:text-cyan2">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Connect With Us
            </h3>
            <p className="mt-5 text-sm leading-relaxed">
              Official contact details will be published once available. Use the enquiry form to
              reach the QGENZ DESIGN team.
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <span
                  className="inline-flex items-center gap-2.5 text-sm text-cloud/45"
                  title="Official email address will be published here"
                >
                  <Mail className="h-4 w-4 text-cyan2/60" />
                  Email — coming soon
                </span>
              </li>
              <li>
                <span
                  className="inline-flex items-center gap-2.5 text-sm text-cloud/45"
                  title="Official LinkedIn page will be linked here"
                >
                  <Linkedin className="h-4 w-4 text-cyan2/60" />
                  LinkedIn — coming soon
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs">© 2026 QGENZ DESIGN. All Rights Reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-xs font-semibold text-cloud transition-colors hover:border-cyan2 hover:text-cyan2"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}

