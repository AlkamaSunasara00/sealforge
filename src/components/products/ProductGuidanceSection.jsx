import React from "react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { CheckCircle2, HelpCircle } from "lucide-react";

export default function ProductGuidanceSection({ guidance }) {
  if (!guidance) return null;

  return (
    <section
      id="application-selection"
      aria-labelledby="application-selection-heading"
      className="py-10 sm:py-14 bg-white border-b border-slate-200 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header + Descriptive CTA */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-bronze-600">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                <span>{guidance.eyebrow}</span>
              </div>
              <h2
                id="application-selection-heading"
                className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-950 leading-tight"
              >
                {guidance.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {guidance.intro}
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="primary" href={guidance.ctaHref}>
                {guidance.ctaLabel}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Pre-Selection & Enquiry Guidance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {guidance.pillars.map((pillar, idx) => (
            <Reveal key={pillar.label} delay={idx * 60} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/60 p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#253664] text-bronze-300 text-xs font-mono font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-brand-950">
                    {pillar.label}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {pillar.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Product-Specific Q&As (All answers rendered directly in initial HTML) */}
        {guidance.qas && guidance.qas.length > 0 && (
          <Reveal delay={120}>
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/40 p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-brand-700">
                <HelpCircle aria-hidden="true" className="w-4 h-4 text-bronze-600 shrink-0" />
                <span>Product Selection Questions</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
                {guidance.qas.map((qa) => (
                  <article
                    key={qa.question}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 shadow-2xs"
                  >
                    <h3 className="flex items-start gap-2 text-sm font-bold text-brand-950 leading-snug">
                      <CheckCircle2
                        aria-hidden="true"
                        className="w-4 h-4 text-bronze-600 shrink-0 mt-0.5"
                      />
                      <span>{qa.question}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                      {qa.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
