"use client";

import { useId, useState } from "react";
import { Phone, Plus } from "lucide-react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { companyInfo } from "@/data/company";

const defaultFaqs = [
  {
    question: "How quickly will I receive an engineering recommendation and quote?",
    answer:
      "Timing depends on the details available and whether your enquiry is for a standard replacement or a custom application. Share your part number, equipment model, and required delivery date so our team can confirm the next steps.",
  },
  {
    question: "Can SealForge supply replacements for imported or obsolete mechanical seals?",
    answer:
      "We can review the existing seal code, pump make and model, or drawing reference to check whether a suitable replacement is available. Shaft dimensions and operating conditions help us assess the fit.",
  },
  {
    question: "Can cutlass bearings be manufactured to custom dimensions?",
    answer:
      "Share the shaft diameter, housing bore, bearing length, and equipment type. Our team can review the dimensions and confirm the available configurations.",
  },
  {
    question: "Do you provide material test certificates and quality reports?",
    answer:
      "Include any documentation requirements in your enquiry. Our team can confirm which certificates or inspection reports are available for the specific product and order.",
  },
  {
    question: "What if I don’t have a full chemical or mechanical datasheet?",
    answer:
      "Start with the details you have, such as an equipment model, part number, or a short description of the issue. Our engineers can tell you which additional details would help.",
  },
];

export default function ContactFAQ({ faqs = defaultFaqs }) {
  const accordionId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby={`${accordionId}-heading`}
      className="scroll-mt-24 border-b border-slate-200 bg-slate-50/70 py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Header & Quick Help Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[84px] lg:self-start space-y-6">
            <Reveal>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-bronze-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                  <span>Technical FAQ</span>
                </div>

                <h2
                  id={`${accordionId}-heading`}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-brand-950"
                >
                  Before you send{" "}
                  <span className="text-bronze-600">your enquiry.</span>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-md">
                  Common questions about OEM replacements, custom dimensions,
                  material certificates, and what to share with our engineering
                  team.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="relative isolate overflow-hidden rounded-2xl bg-brand-950 p-6 text-white shadow-[0_20px_50px_-20px_rgba(10,17,34,0.4)]">
                <div
                  aria-hidden="true"
                  className="bg-grid-pattern absolute inset-0 -z-10 opacity-[0.07]"
                />
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-bronze-300">
                  Direct Engineering Desk
                </p>
                <p className="mt-1.5 text-base font-bold text-white">
                  Still have a specific requirement?
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-steel-200">
                  Send your equipment model or fluid details and we&apos;ll
                  recommend the right configuration.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button variant="primary" href="#conversation">
                    Ask an Engineer
                  </Button>
                  <a
                    href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-steel-200 hover:text-white transition-colors"
                  >
                    <Phone aria-hidden="true" className="h-3.5 w-3.5 text-bronze-400" />
                    <span>{companyInfo.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>

          {/* Right Numbered Accordion Cards */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${accordionId}-question-${index}`;
              const panelId = `${accordionId}-answer-${index}`;
              const numberLabel = String(index + 1).padStart(2, "0");

              return (
                <Reveal key={question} delay={index * 45}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-[#253664] bg-white shadow-[0_16px_36px_-18px_rgba(37,54,100,0.22)]"
                        : "border-slate-200/90 bg-white hover:border-[#253664]/35"
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex((current) =>
                            current === index ? null : index,
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#253664]"
                      >
                        <span className="flex items-start sm:items-center gap-3.5 min-w-0">
                          <span
                            className={`mt-0.5 sm:mt-0 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold transition-colors ${
                              isOpen
                                ? "bg-[#253664] text-bronze-300"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {numberLabel}
                          </span>
                          <span className="text-sm sm:text-base font-bold leading-snug text-brand-950">
                            {question}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-[#253664] bg-[#253664] text-bronze-300"
                              : "border-slate-200 bg-slate-50 text-[#253664]"
                          }`}
                        >
                          <Plus
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? "rotate-45" : "rotate-0"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="border-t border-slate-100 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pl-[4.125rem] text-sm leading-relaxed text-slate-600">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
