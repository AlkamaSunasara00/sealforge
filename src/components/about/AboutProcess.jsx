"use client";

import Image from "next/image";
import { ClipboardList, Layers, PackageCheck, Ruler } from "lucide-react";

import { selectionSteps } from "@/data/about";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import dutyAnalysisImg from "@/assets/home/duty-analysis-industrial-engineering.webp";
import compatibilityImg from "@/assets/about/story-02-materials.webp";
import dimensionalImg from "@/assets/about/story-03-guidance.webp";
import dispatchImg from "@/assets/home/industrial-quality-dispatch.webp";

const stepVisuals = [
  {
    label: "Operating duty sheet",
    icon: ClipboardList,
    image: dutyAnalysisImg,
    alt: "Engineer reviewing industrial pump and seal operating duty parameters",
    fields: ["Fluid chemistry", "Temperature", "Pressure", "Flow"],
  },
  {
    label: "Material compatibility",
    icon: Layers,
    image: compatibilityImg,
    alt: "Sealing faces, an elastomer bellows, and a polymer sample on an engineering workbench",
    fields: ["SSiC / Carbon / TC", "FKM / EPDM / FFKM", "PVDF / PFA"],
  },
  {
    label: "Dimensional verification",
    icon: Ruler,
    image: dimensionalImg,
    alt: "A seal ring being measured with a caliper beside a cross-section drawing",
    fields: ["EN 12756", "ISO 5199", "ANSI B73.1"],
  },
  {
    label: "Dispatch & technical support",
    icon: PackageCheck,
    image: dispatchImg,
    alt: "SealForge quality inspection and industrial dispatch packaging",
    fields: ["Hydrostatic QC", "MTC & Drawings", "Commissioning Backup"],
  },
];

export default function AboutProcess() {
  return (
    <section
      aria-labelledby="about-process-heading"
      className="border-b border-slate-200 bg-slate-50/70 py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Editorial Header */}
        <Reveal className="grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-bronze-600">
              <span className="h-1.5 w-1.5 rounded-full bg-bronze-600" />
              <span>How we collaborate with plant engineers</span>
            </div>

            <h2
              id="about-process-heading"
              className="mt-3 max-w-xl text-3xl font-bold uppercase leading-[1.08] tracking-tight text-brand-950 sm:text-4xl lg:text-5xl"
            >
              Selection starts with{" "}
              <span className="text-bronze-700">your operating duty.</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-slate-600">
            Good recommendations begin with the exact chemical, thermal, and
            hydraulic conditions your equipment faces. Here is our 4-step
            engineering workflow from duty datasheet to verified dispatch.
          </p>
        </Reveal>

        {/* 2x2 Architectural Bento Grid */}
        <Reveal delay={80}>
          <ol
            role="list"
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6"
          >
            {selectionSteps.map((step, index) => {
              const visual = stepVisuals[index];
              const Icon = visual?.icon;

              return (
                <li
                  key={step.number}
                  className="group relative flex flex-col sm:flex-row overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_18px_44px_-24px_rgba(10,17,34,0.12)] transition-all duration-300 hover:border-[#253664]/30 hover:shadow-[0_24px_54px_-22px_rgba(37,54,100,0.18)]"
                >
                  {/* Visual Stage */}
                  {visual?.image && (
                    <div className="relative h-52 sm:h-auto sm:w-48 md:w-56 shrink-0 overflow-hidden bg-[#0a1122]">
                      <Image
                        src={visual.image}
                        alt={visual.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#070d1c]/85 via-[#070d1c]/20 to-transparent"
                      />

                      {/* Floating Step Number */}
                      <div className="absolute top-3.5 left-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#253664]/90 backdrop-blur-md border border-white/15 px-2.5 py-1 font-mono text-xs font-bold text-white shadow-sm">
                          <span className="text-bronze-300">{step.number}</span>
                        </span>
                      </div>

                      {/* Bottom Visual Label */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2 text-white">
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-bronze-300"
                          />
                        )}
                        <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-wider text-white/90">
                          {visual.label}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Step Content */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4">
                    <div className="space-y-2">
                      {step.detail && (
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-bronze-600">
                          {step.detail}
                        </p>
                      )}

                      <h3 className="text-lg sm:text-xl font-bold leading-tight tracking-tight text-brand-950">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>

                    {visual?.fields && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                        {visual.fields.map((field) => (
                          <span
                            key={field}
                            className="inline-flex items-center rounded-lg bg-slate-100/90 border border-slate-200/70 px-2.5 py-1 text-[11px] font-mono font-medium text-slate-700"
                          >
                            {field}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Cohesive Navy Action Bar */}
        <Reveal delay={140}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-3xl bg-[#253664] px-6 py-6 sm:px-8 sm:py-7 text-white shadow-[0_24px_54px_-20px_rgba(37,54,100,0.45)]">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-bronze-300 block">
                Application Engineering Desk
              </span>
              <p className="text-lg sm:text-xl font-bold tracking-tight">
                Have operating parameters ready for review?
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="white" href="/contact">
                Start an Engineering Selection
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}