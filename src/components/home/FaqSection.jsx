"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Plus, Phone, ArrowUpRight } from "lucide-react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { companyInfo } from "@/data/company";
import { homeFaqs } from "@/data/homeFaq";

export default function FaqSection() {
  const sectionId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby={`${sectionId}-heading`}
      className="relative bg-slate-50/70 border-b border-slate-200 py-14 sm:py-18 lg:py-22 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[88px] lg:self-start space-y-6">
            <Reveal>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-bronze-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                  <span>FREQUENTLY ASKED QUESTIONS</span>
                </div>

                <h2
                  id={`${sectionId}-heading`}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-950 uppercase leading-[1.08]"
                >
                  ENGINEERING CLARITY{" "}
                  <span className="text-bronze-700">BEFORE YOU SPECIFY.</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md font-normal">
                  Direct answers on SealForge manufacturing standards, OEM seal
                  interchangeability, material compatibility, and technical RFQ
                  support.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6 space-y-4 shadow-[0_14px_34px_-22px_rgba(10,17,34,0.14)]">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-bronze-600 block">
                    Mumbai Application Desk
                  </span>
                  <p className="text-base font-bold text-brand-950">
                    Need help matching a seal, pump, or bearing?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Send your operating duty or part code to our engineers for
                    a verified recommendation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Button variant="primary" href="/contact#conversation">
                    Ask an Engineer
                  </Button>

                  <a
                    href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#253664] hover:text-bronze-700 transition-colors"
                  >
                    <Phone aria-hidden="true" className="w-3.5 h-3.5 text-bronze-600" />
                    <span>{companyInfo.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>

          {/* Right Smooth Accordion List */}
          <div className="lg:col-span-7 space-y-3">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${sectionId}-panel-${idx}`;
              const btnId = `${sectionId}-btn-${idx}`;

              return (
                <Reveal key={faq.question} delay={idx * 35}>
                  <div
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "bg-white border-[#253664]/30 shadow-[0_18px_40px_-20px_rgba(37,54,100,0.2)] ring-1 ring-[#253664]/10"
                        : "bg-slate-50/75 border-slate-200/80 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253664] rounded-2xl"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors duration-300 ${
                              isOpen
                                ? "bg-[#253664] text-bronze-300"
                                : "bg-white text-slate-500 border border-slate-200/80"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-sm sm:text-base font-bold tracking-tight leading-snug transition-colors ${
                              isOpen ? "text-brand-950" : "text-slate-800"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? "bg-[#253664]/10 text-[#253664] rotate-45"
                              : "bg-white text-slate-500 border border-slate-200/80"
                          }`}
                        >
                          <Plus className="w-4 h-4" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-5 pl-[3.625rem] sm:px-5 sm:pb-5 sm:pl-[4.125rem] text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            {/* Contextual Internal Links */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500">
              <span>Explore full specifications across our three product families.</span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#253664] hover:text-bronze-700 transition-colors"
              >
                <span>Browse Product Catalogue</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
