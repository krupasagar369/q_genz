'use client';
import { useRef, useState } from 'react';

export default function EnquiryChat() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);


  function close() { setOpen(false); trigger.current?.focus(); }
  const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-[#202A44] outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200';
  return (
    <aside className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] right-3 z-[60] flex flex-col items-end gap-2 sm:right-6" aria-label="Business enquiry" onKeyDown={e => { if(e.key === 'Escape' && open) close(); }}>
      <section id="qgenz-enquiry-panel" hidden={!open} aria-labelledby="qgenz-enquiry-title" className="w-[min(380px,calc(100vw-1.5rem))] max-h-[calc(100dvh-9rem-env(safe-area-inset-bottom,0px))] overflow-y-auto rounded-2xl border border-slate-200 bg-white text-[#202A44] shadow-2xl">
        <div className="bg-[#202A44] px-4 py-3 text-white">
          <div className="flex items-center justify-between gap-3"><div><h2 id="qgenz-enquiry-title" style={{ color: "#FFFFFF", margin: 0, fontSize: "18px", lineHeight: "1.3" }} className="font-bold">QGENZ DESIGN</h2><p className="text-sm text-cyan-300">Let's connect</p></div><button type="button" onClick={close} aria-label="Close enquiry" className="rounded-lg p-2 text-2xl hover:bg-white/10">×</button></div>
          <p className="mt-1 text-sm" style={{ color: "#FFFFFF" }}>How can we help your business grow?</p>
        </div>
        <form className="space-y-2 p-3" autoComplete="off" onChange={() => setNotice(false)} onSubmit={e => { e.preventDefault(); setNotice(true); }}>
          <label className="block text-sm font-medium">Full Name *<input name="name" autoComplete="off" required maxLength={120} placeholder="Enter your name" className={field}/></label>
          <label className="block text-sm font-medium">Phone Number *<input name="phone" type="tel" autoComplete="off" required maxLength={30} placeholder="Enter your phone number" className={field}/></label>
          <label className="block text-sm font-medium">Email Address *<input name="email" type="email" autoComplete="off" required maxLength={254} placeholder="Enter your email address" className={field}/></label>
          <label className="block text-sm font-medium">Description *<textarea name="description" required maxLength={2000} rows={2} placeholder="Tell us about your requirements..." className={field}/></label>
          <button type="submit" className="w-full rounded-lg bg-[#202A44] px-4 py-2.5 font-semibold text-white transition-colors hover:bg-[#0057D9]">Send to Mail</button>
          <p className="text-xs text-slate-500">Email delivery is not connected yet.</p>
          {notice && <p role="status" className="rounded-lg bg-cyan-50 p-3 text-sm">Form validated. No email has been sent.</p>}
        </form>
      </section>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="qgenz-enquiry-panel" aria-label={open ? 'Close enquiry form' : 'Open enquiry form'} onClick={() => open ? close() : setOpen(true)} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#202A44] text-white shadow-xl ring-2 ring-cyan-400/60 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-cyan-500">
        {open ? <span className="text-3xl">×</span> : <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4a8.5 8.5 0 1 1 15-4.5Z"/><path d="M9 10h7M9 14h4"/></svg>}
      </button>
    </aside>
  );
}
