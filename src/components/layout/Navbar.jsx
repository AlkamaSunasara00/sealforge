"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import { companyInfo } from "@/data/company";
import Button from "@/components/common/Button";
import logoBlue from "@/assets/logos/sealforge.svg";
import logoWhite from "@/assets/logos/sealforge-white.svg";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DARK_HERO_ROUTES = new Set(["/", "/products", "/about", "/about-us", "/contact"]);

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);
  const useSolidWhiteBar = scrolled || mobileMenuOpen || !hasDarkHero;

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 36) return true;
        if (prev && y < 12) return false;
        return prev;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Only reserve top space on pages without a full-bleed dark hero */}
      {!hasDarkHero && (
        <div className="h-16 sm:h-[68px] w-full shrink-0" aria-hidden="true" />
      )}

      <header className="fixed top-0 inset-x-0 z-50 w-full">
        <nav
          aria-label="Main navigation"
          className={`w-full h-16 sm:h-[68px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            useSolidWhiteBar
              ? "bg-white/75 backdrop-blur-sm border-b border-slate-200/70 shadow-[0_8px_28px_-12px_rgba(10,17,34,0.12)]"
              : "bg-transparent border-b border-transparent shadow-none"
          }`}
        >
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Logo: White on transparent dark hero, Blue on white scrolled bar */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90"
            >
              <Image
                src={useSolidWhiteBar ? logoBlue : logoWhite}
                alt="SealForge"
                priority
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-semibold tracking-tight rounded-xl transition-all duration-200 ${
                      useSolidWhiteBar
                        ? active
                          ? "bg-[#253664] text-white shadow-xs"
                          : "text-slate-700 hover:text-[#253664] hover:bg-slate-900/5"
                        : active
                          ? "bg-white/18 text-white ring-1 ring-white/30 shadow-xs"
                          : "text-white/85 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-4 right-4 h-[2.5px] rounded-full bg-bronze-400"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant={useSolidWhiteBar ? "primary" : "white"}
                href="/contact#conversation"
              >
                Get a Quote
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2.5">
              <Link
                href="/contact#conversation"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  useSolidWhiteBar
                    ? "text-white bg-[#253664] shadow-xs"
                    : "text-[#0a1122] bg-white shadow-xs"
                }`}
              >
                Quote
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  useSolidWhiteBar
                    ? "text-slate-800 hover:bg-slate-100"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-5 space-y-4 shadow-xl">
              <div className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                        active
                          ? "bg-[#253664]/8 text-[#253664]"
                          : "text-slate-800 hover:text-[#253664] hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <Link
                  href="/contact#conversation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-[#253664] hover:bg-[#1c2a4f] rounded-xl shadow"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl font-mono"
                >
                  <Phone className="w-4 h-4 text-[#253664]" />
                  <span>{companyInfo.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
