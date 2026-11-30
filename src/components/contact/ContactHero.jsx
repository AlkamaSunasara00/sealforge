"use client";

import { useEffect, useState } from "react";
import { getImageProps } from "next/image";
import Button from "@/components/common/Button";
import { companyInfo } from "@/data/company";
import workbenchDesktop from "@/assets/contact/sealforge-workbench-desktop.webp";
import workbenchMobile from "@/assets/contact/sealforge-workbench-mobile.webp";

const { props: desktopImage } = getImageProps({
  src: workbenchDesktop,
  alt: "",
  sizes: "100vw",
});

const { props: mobileImage } = getImageProps({
  src: workbenchMobile,
  alt: "",
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
});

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

      if (revealFrame !== undefined) {
        cancelAnimationFrame(revealFrame);
      }
    };
  }, []);

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="relative isolate min-h-[100svh] flex flex-col justify-between lg:flex-row lg:items-center overflow-hidden bg-[#040e20] text-white"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center px-4 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-10 lg:px-8 lg:py-24">
        <div
          className={`max-w-xl lg:max-w-[47%] motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "motion-safe:translate-y-2 motion-safe:opacity-90"
          }`}
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bronze-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full shrink-0 bg-bronze-400"
            />
            <span>Contact SealForge</span>
          </p>

          <h1
            id="contact-hero-title"
            className="mt-3 sm:mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Let’s talk about
            <span className="block text-bronze-400">your application.</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-steel-200 sm:mt-6 sm:text-lg">
            Share a drawing, part number, or operating conditions. A SealForge
            application engineer can help you specify a new part or identify a
            replacement for your seal, pump, or cutlass bearing.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-8">
            <Button variant="primary" href="#conversation">
              Submit Technical Enquiry
            </Button>

            <a
              href={phoneHref}
              className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-bronze-300 hover:decoration-bronze-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-300"
            >
              Call {companyInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full shrink-0 aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto"
      >
        <picture className="block h-full w-full">
          <source
            media="(min-width: 1024px)"
            srcSet={desktopImage.srcSet || desktopImage.src}
            sizes={desktopImage.sizes}
          />

          {/* getImageProps supplies Next.js image attributes for the picture fallback. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...mobileImage}
            className={`h-full w-full object-cover object-[center_55%] lg:origin-right lg:object-right motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out ${
              isVisible ? "scale-100" : "motion-safe:scale-[1.035]"
            }`}
          />
        </picture>

        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#040e20] to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#040e20_0%,#040e20f2_23%,#040e20ba_40%,#040e2040_58%,transparent_76%)] lg:block" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-bronze-500/40"
      />
    </section>
  );
}