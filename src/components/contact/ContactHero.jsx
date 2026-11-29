"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/common/Button";
import sealForgeExplodedHero from "@/assets/contact/seal-forge-exploded-hero.png";
import { companyInfo } from "@/data/company";

export default function ContactHero() {
  const [isVisible, setIsVisible] = useState(false);
  const phoneHref = `tel:${companyInfo.phone.replace(/\s+/g, "")}`;

  useEffect(() => {
    let revealFrame;

    const initialFrame = requestAnimationFrame(() => {
      revealFrame = requestAnimationFrame(() => setIsVisible(true));
    });

    return () => {
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(revealFrame);
    };
  }, []);

  const entrance = [
    "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "motion-reduce:translate-y-0 motion-reduce:blur-none motion-reduce:opacity-100 motion-reduce:transition-none",
    isVisible
      ? "translate-y-0 blur-0 opacity-100"
      : "translate-y-4 blur-[4px] opacity-0",
  ].join(" ");

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="relative isolate min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#040e20] text-white"
    >
      {/* Exploded Mechanical Seal Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute inset-0 origin-right transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isVisible ? "scale-100 opacity-100" : "scale-[1.05] opacity-0"
          }`}
        >
          <Image
            src={sealForgeExplodedHero}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] lg:object-right"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#040e20]/85 via-[#040e20]/75 to-[#040e20]/95 lg:bg-[linear-gradient(90deg,#040e20_0%,#040e20f2_24%,#040e20a6_44%,transparent_68%)]" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-4 pt-24 pb-14 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-28 lg:pb-20">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div
            className={`${entrance} mb-3 sm:mb-4 inline-flex items-center gap-2 text-xs font-mono font-bold tracking-[0.18em] uppercase text-bronze-300`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-bronze-400" />
            <span>Contact SealForge</span>
          </div>

          {/* Heading */}
          <h1
            id="contact-hero-title"
            className="text-4xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            <span className={`${entrance} block delay-75`}>
              From question
            </span>
            <span className={`${entrance} block text-bronze-400 delay-150`}>
              to solution.
            </span>
          </h1>

          {/* Description */}
          <p
            className={`${entrance} mt-5 sm:mt-6 max-w-xl text-sm leading-7 text-steel-200 sm:text-base sm:leading-8 lg:text-lg font-normal delay-[220ms]`}
          >
            Talk to a SealForge application engineer about{" "}
            <strong className="font-semibold text-white">mechanical seals</strong>,{" "}
            <strong className="font-semibold text-white">chemical pumps</strong>, or{" "}
            <strong className="font-semibold text-white">cutlass bearings</strong>.
            Share a part number, drawing, or a few details about your application.
          </p>

          {/* Compact Engineering Support Chips */}
          <div
            className={`${entrance} mt-5 flex flex-wrap items-center gap-2 delay-[280ms]`}
          >
            {[
              "24h Engineer Response",
              "OEM Cross-Reference",
              "Kurla (W), Mumbai",
            ].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] font-mono tracking-wide text-slate-200 backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div
            className={`${entrance} mt-7 sm:mt-8 flex flex-wrap items-center gap-4 delay-[340ms]`}
          >
            <Button variant="primary" href="#conversation">
              Submit Technical Enquiry
            </Button>

            <Button variant="white" href={phoneHref}>
              Call {companyInfo.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-bronze-500/40"
        aria-hidden="true"
      />
    </section>
  );
}
