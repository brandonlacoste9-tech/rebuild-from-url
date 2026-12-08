"use client";
import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";

export default function Component() {
  const [lang, setLang] = useState<'EN' | 'FR'>('EN');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setShowForm(false);
    setSubmitted(false);
  };

  return (
    <div className="bg-white text-zinc-950 font-sans">
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} onStart={() => setShowForm(true)} />

      {/* Logo strip */}
      <div className="border-y border-zinc-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-center items-center gap-12 text-sm text-zinc-500 tracking-widest">
          <div>CANADA</div><div>ŞİŞLİ</div><div>LIFETIME WARRANTY</div><div>QUOTE IN CAD</div>
        </div>
      </div>

      {/* 3 feature cards */}
      <div id="treatments" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="text-emerald-700 text-sm tracking-[2px] mb-3">TREATMENTS</div>
          <div className="text-4xl font-bold tracking-tight">What Canadians travel for</div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Dental implants", desc: "Permanent replacement for missing teeth, with a lifetime warranty on the implant." },
            { title: "Zirconia crowns", desc: "Strong, natural-looking permanent crowns for damaged or heavily restored teeth." },
            { title: "Smile design", desc: "Shape, colour and symmetry planned as one smile — veneers and crowns combined as needed." }
          ].map((t: any, i: any) => (
            <div key={i} className="border border-zinc-200 rounded-2xl p-8 hover:bg-zinc-50 transition-colors">
              <div className="font-semibold text-xl mb-3">{t.title}</div>
              <p className="text-zinc-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-4 text-sm text-zinc-500">Dentures also available. Pricing quoted per case in CAD.</div>
      </div>

      {/* Metrics / package strip */}
      <div id="included" className="bg-zinc-950 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-emerald-400 text-sm tracking-[2px] mb-4 text-center">THE PATIENT PACKAGE</div>
          <div className="text-center text-4xl font-bold tracking-tight mb-12">What’s included when you travel</div>
          <div className="grid md:grid-cols-3 gap-px bg-zinc-800">
            {["Hotel stay", "Airport & hotel transfers", "Consultation + X-ray", "Medication", "Follow-up care", "Lifetime warranty on implants"].map((item: any, i: any) => (
              <div key={i} className="bg-zinc-950 p-8 text-center border-r border-b border-zinc-800 last:border-r-0">{item}</div>
            ))}
          </div>
          <div className="text-center text-sm text-zinc-400 mt-8">Your written quote confirms exactly what your package includes before you book or travel.</div>
        </div>
      </div>

      {/* Referral + form trigger */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-center border-b border-zinc-200">
        <div className="text-sm text-emerald-700 tracking-[2px] mb-2">YOUR CANADIAN REFERRAL CODE</div>
        <div className="font-mono text-3xl tracking-[4px] mb-2">LACOSTE-CA</div>
        <button onClick={() => navigator.clipboard.writeText('LACOSTE-CA')} className="text-xs text-emerald-600 hover:underline">Copy</button>
      </div>

      {/* Assessment form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6" onClick={resetForm}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full" onClick={(e: any) => e.stopPropagation()}>
            {!submitted ? (
              <>
                <div className="font-semibold text-2xl mb-2">Start my free assessment</div>
                <div className="text-zinc-600 mb-6">Quote in Canadian dollars, in writing, before you travel.</div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" placeholder="Full name" className="w-full border border-zinc-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" required />
                  <input type="email" placeholder="Email address" className="w-full border border-zinc-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" required />
                  <textarea placeholder="Briefly describe your case" className="w-full border border-zinc-300 rounded-lg px-4 py-3 h-24 focus:outline-none focus:ring-2 focus:ring-emerald-600" required />
                  <button type="submit" disabled={submitting} className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-medium disabled:opacity-70 transition-colors">
                    {submitting ? 'Sending…' : 'Send my free assessment request'}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-emerald-600 text-5xl mb-4">✓</div>
                <div className="font-semibold text-xl mb-2">Request received</div>
                <p className="text-zinc-600">We’ll reply with your CAD quote within two business days.</p>
                <button onClick={resetForm} className="mt-6 text-sm text-emerald-600">Close</button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="border-t border-zinc-200 py-10 text-sm text-zinc-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-y-4">
          <div>Klinik No.1 • No:181, Şişli, İstanbul, Türkiye • Monday–Saturday 10:00–19:00</div>
          <div>Referral code LACOSTE-CA • All quotes in CAD</div>
        </div>
      </footer>
    </div>
  );
}
