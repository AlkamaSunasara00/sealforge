import Image from "next/image";
import Link from "next/link";
import { Oswald, Source_Sans_3 } from "next/font/google";
import Button from "@/components/common/Button";
import mechanicalSealImg from "@/assets/404/mechanical-seal.png";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export default function NotFound() {
  const radialTicks = Array.from({ length: 48 }, (_, i) => (i * 360) / 48);
  const dialTicks = Array.from({ length: 24 }, (_, i) => (i * 360) / 24);
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <section
      data-not-found-page=""
      aria-labelledby="not-found-title"
      className={`${sourceSans.className} relative isolate flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-white px-5 py-6 text-[#253664] sm:px-8 sm:py-8`}
    >
      {/* Multi-Layer Engineering Drafting Table Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        {/* Soft Center Radial Depth Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(37,54,100,0.055)_0%,rgba(37,54,100,0.015)_38%,transparent_70%)]" />

        {/* Architectural Grid */}
        <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_78%)]" />

        {/* Corner Drafting Registration Marks */}
        <div className="absolute left-5 top-5 hidden h-6 w-6 border-l-2 border-t-2 border-[#253664]/15 sm:block" />
        <div className="absolute right-5 top-5 hidden h-6 w-6 border-r-2 border-t-2 border-[#253664]/15 sm:block" />
        <div className="absolute bottom-5 left-5 hidden h-6 w-6 border-b-2 border-l-2 border-[#253664]/15 sm:block" />
        <div className="absolute bottom-5 right-5 hidden h-6 w-6 border-b-2 border-r-2 border-[#253664]/15 sm:block" />

        {/* Top-Left: Orthographic Dimension & Tolerance Arc Geometry */}
        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="absolute -left-24 -top-24 h-72 w-72 text-[#253664]/[0.075] sm:-left-16 sm:-top-16 sm:h-[26rem] sm:w-[26rem] lg:h-[32rem] lg:w-[32rem]"
        >
          <path d="M40 220 H220 V40" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M40 160 H160 V40"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <path
            d="M40 310 L310 40"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          <path
            d="M90 420 A330 330 0 0 1 420 90"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M140 420 A280 280 0 0 1 420 140"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="8 6"
          />
          <rect
            x="210"
            y="210"
            width="90"
            height="90"
            stroke="currentColor"
            strokeWidth="1.25"
            transform="rotate(45 255 255)"
          />
          <circle cx="220" cy="220" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="160" cy="160" r="5" fill="currentColor" />
        </svg>

        {/* Bottom-Right: Slow-Rotating Concentric Mechanical Flange Blueprint */}
        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="absolute -bottom-[24%] -right-[26%] h-[34rem] w-[34rem] text-[#253664]/[0.07] sm:-bottom-[20%] sm:-right-[16%] sm:h-[48rem] sm:w-[48rem] lg:h-[58rem] lg:w-[58rem] motion-safe:animate-[spin_90s_linear_infinite]"
        >
          <line x1="0" y1="400" x2="800" y2="400" stroke="currentColor" strokeWidth="1.25" />
          <line x1="400" y1="0" x2="400" y2="800" stroke="currentColor" strokeWidth="1.25" />
          <line x1="117" y1="117" x2="683" y2="683" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
          <line x1="683" y1="117" x2="117" y2="683" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />

          <circle cx="400" cy="400" r="145" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="168" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="400" cy="400" r="225" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="265" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="400" cy="400" r="325" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="400" cy="400" r="365" stroke="currentColor" strokeWidth="1.25" />

          {radialTicks.map((deg) => (
            <line
              key={deg}
              x1="400"
              y1="175"
              x2="400"
              y2="235"
              stroke="currentColor"
              strokeWidth="1.1"
              transform={`rotate(${deg} 400 400)`}
            />
          ))}

          {boltAngles.map((deg) => (
            <circle
              key={deg}
              cx="400"
              cy="75"
              r="22"
              stroke="currentColor"
              strokeWidth="1.25"
              transform={`rotate(${deg} 400 400)`}
            />
          ))}
        </svg>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Centered 404 Dimensional Artwork */}
        <div
          aria-hidden="true"
          className="group relative isolate flex w-full max-w-[50rem] flex-nowrap items-center justify-center py-2 sm:py-3 motion-safe:animate-[sealforge-chapter-enter_0.65s_cubic-bezier(0.22,1,0.36,1)_60ms_both]"
        >
          {/* Thin, low-opacity blue dashed shaft centerline behind all three */}
          <div className="absolute inset-x-0 top-1/2 -z-10 border-t border-dashed border-[#253664]/25" />

          {[0, 1].map((end) => (
            <span
              key={end}
              className={`absolute top-1/2 -z-10 size-2.5 -translate-y-1/2 rounded-full border border-[#253664]/40 bg-white shadow-2xs ${
                end === 0 ? "left-0" : "right-0"
              }`}
            />
          ))}

          {/* Left 4 with Layered Offset Depth */}
          <span className="relative inline-block px-1.5 sm:px-3">
            <span
              className={`${oswald.className} pointer-events-none absolute inset-0 inline-block origin-center translate-x-1.5 translate-y-1.5 scale-x-[1.2] select-none text-[clamp(5.75rem,21vw,12.75rem)] font-bold leading-none tracking-tight text-[#253664]/[0.1]`}
            >
              4
            </span>
            <span
              style={{ WebkitTextStroke: "0.025em #253664" }}
              className={`${oswald.className} relative inline-block origin-center scale-x-[1.2] select-none bg-gradient-to-b from-[#253664] via-[#1f2e57] to-[#0f1a38] bg-clip-text text-[clamp(5.75rem,21vw,12.75rem)] font-bold leading-none tracking-tight text-transparent drop-shadow-[0_18px_26px_rgba(37,54,100,0.2)]`}
            >
              4
            </span>
          </span>

          {/* Center Mechanical Seal Zero with Precision Dial & Depth Shadow */}
          <div className="relative mx-2 aspect-square w-[clamp(6rem,21.5vw,12.25rem)] shrink-0 sm:mx-4">
            {/* Soft radial floor shadow */}
            <div className="absolute inset-[8%] rounded-full bg-[#253664]/[0.07] blur-xl transition-transform duration-700 motion-safe:group-hover:scale-110" />

            {/* Precision Degree Dial SVG Ring */}
            <svg
              viewBox="0 0 200 200"
              fill="none"
              className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-[#253664]/20 motion-safe:animate-[spin_40s_linear_infinite]"
            >
              <circle
                cx="100"
                cy="100"
                r="94"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {dialTicks.map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="3"
                  x2="100"
                  y2="9"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </svg>

            <Image
              src={mechanicalSealImg}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 24vw, 200px"
              className="relative z-10 object-contain drop-shadow-[0_20px_28px_rgba(37,54,100,0.24)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:rotate-[16deg] motion-safe:group-hover:scale-105"
            />
          </div>

          {/* Right 4 with Layered Offset Depth */}
          <span className="relative inline-block px-1.5 sm:px-3">
            <span
              className={`${oswald.className} pointer-events-none absolute inset-0 inline-block origin-center translate-x-1.5 translate-y-1.5 scale-x-[1.2] select-none text-[clamp(5.75rem,21vw,12.75rem)] font-bold leading-none tracking-tight text-[#253664]/[0.1]`}
            >
              4
            </span>
            <span
              style={{ WebkitTextStroke: "0.025em #253664" }}
              className={`${oswald.className} relative inline-block origin-center scale-x-[1.2] select-none bg-gradient-to-b from-[#253664] via-[#1f2e57] to-[#0f1a38] bg-clip-text text-[clamp(5.75rem,21vw,12.75rem)] font-bold leading-none tracking-tight text-transparent drop-shadow-[0_18px_26px_rgba(37,54,100,0.2)]`}
            >
              4
            </span>
          </span>
        </div>

        <h1
          id="not-found-title"
          className={`${oswald.className} mt-2 text-3xl font-bold tracking-tight text-[#253664] sm:mt-3 sm:text-5xl motion-safe:animate-[sealforge-chapter-enter_0.65s_cubic-bezier(0.22,1,0.36,1)_160ms_both]`}
        >
          <span className="sr-only">404 — </span>
          Page not found.
        </h1>

        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-lg motion-safe:animate-[sealforge-chapter-enter_0.65s_cubic-bezier(0.22,1,0.36,1)_220ms_both]">
          This page may have moved. Explore our products or return to the
          homepage.
        </p>

        <div className="mt-5 sm:mt-6 flex w-full flex-col items-stretch justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:items-center motion-safe:animate-[sealforge-chapter-enter_0.65s_cubic-bezier(0.22,1,0.36,1)_280ms_both]">
          <Button variant="primary" href="/products">
            Explore products
          </Button>

          <Button variant="secondary" href="/">
            Back to home
          </Button>
        </div>

        {/* Subtle Quick-Jump Engineering Directory */}
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-[#253664]/10 pt-3.5 text-xs font-mono text-slate-500 motion-safe:animate-[sealforge-chapter-enter_0.65s_cubic-bezier(0.22,1,0.36,1)_340ms_both]">
          <Link href="/products#mechanical-seals" className="hover:text-[#253664] transition-colors">
            Mechanical Seals
          </Link>
          <span aria-hidden="true" className="text-[#253664]/25">·</span>
          <Link href="/products#industrial-pumps" className="hover:text-[#253664] transition-colors">
            Industrial Pumps
          </Link>
          <span aria-hidden="true" className="text-[#253664]/25">·</span>
          <Link href="/products#cutlass-bearings" className="hover:text-[#253664] transition-colors">
            Cutlass Bearings
          </Link>
          <span aria-hidden="true" className="text-[#253664]/25">·</span>
          <Link href="/contact" className="hover:text-[#253664] transition-colors">
            Contact Engineering
          </Link>
        </div>
      </div>
    </section>
  );
}
