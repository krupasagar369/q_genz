"use client";
import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';

export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <a href="#home" aria-label="QGENZ DESIGN home" className="flex min-w-0 items-center shrink-0">
      <img
        src={compact ? "/brand/q-symbol.png" : "/brand/qgenz-horizontal.png"}
        alt="QGENZ DESIGN - Engineer. Integrate. Scale."
        className={cn(
          compact ? "h-12 w-12 object-contain" : "w-[210px] sm:w-[260px] h-auto max-h-[76px] object-contain",
          dark && "bg-white rounded-md p-1"
        )}
      />
    </a>
  );
}

export function CircuitPath({
  className = '',
  stroke = '#00C9F5',
  duration = 6,
  delay = 0,
}: {
  className?: string;
  stroke?: string;
  duration?: number;
  delay?: number;
}) {
  return (
    <svg viewBox="0 0 400 80" fill="none" className={className} aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M0 40 H120 L150 10 H260 L290 40 H400"
        stroke={stroke}
        strokeOpacity="0.15"
        strokeWidth="1.5"
      />
      <path
        d="M0 40 H120 L150 10 H260 L290 40 H400"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        style={{ strokeDasharray: 80, strokeDashoffset: 80 }}
        >
        <animate
          attributeName="stroke-dashoffset"
          from="80"
          to="-320"
          dur={`${duration}s`}
          begin={`${delay}s`}
          repeatCount="indefinite"
        />
      </path>
      <circle r="3" fill={stroke}>
        <animateMotion
          path="M0 40 H120 L150 10 H260 L290 40 H400"
          dur={`${duration}s`}
          begin={`${delay}s`}
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

export function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] ${
        dark ? 'text-cyan2' : 'text-royal'
      }`}
    >
      <span className={`h-px w-8 ${dark ? 'bg-cyan2' : 'bg-royal'}`} aria-hidden="true" />
      {children}
      <span className={`h-px w-8 ${dark ? 'bg-cyan2' : 'bg-royal'}`} aria-hidden="true" />
    </motion.p>
  );
}

