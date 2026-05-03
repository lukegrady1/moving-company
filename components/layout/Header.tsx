"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { COMPANY, isOpenNow } from "@/lib/data/company";
import { SERVICES } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openNow, setOpenNow] = useState(false);

  useEffect(() => {
    setOpenNow(isOpenNow());
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-canvas/95 backdrop-blur-sm border-b border-rule"
            : "bg-transparent"
        )}
      >
        <div className="container-wide flex h-[72px] items-center justify-between md:h-[84px]">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl font-semibold tracking-tight text-ink hover:text-signal transition-colors"
            aria-label={`${COMPANY.name} home`}
          >
            {COMPANY.name}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9">
            <div className="group relative">
              <button className="flex items-center gap-1 text-[15px] font-medium text-ink hover:text-signal transition-colors py-2">
                Services
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="min-w-[280px] rounded border border-rule bg-paper p-2 shadow-[0_12px_40px_rgba(28,27,23,0.08)]">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex flex-col gap-0.5 rounded px-4 py-3 hover:bg-canvas transition-colors"
                    >
                      <span className="font-serif text-lg text-ink">
                        {s.name}
                      </span>
                      <span className="text-sm text-ink-muted">{s.short}</span>
                    </Link>
                  ))}
                  <div className="my-1 h-px bg-rule" />
                  <Link
                    href="/services"
                    className="flex items-center gap-2 rounded px-4 py-2.5 text-sm font-medium text-signal hover:gap-3 transition-all"
                  >
                    View all services →
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/areas"
              className="text-[15px] font-medium text-ink hover:text-signal transition-colors"
            >
              Service Areas
            </Link>
            <Link
              href="/about"
              className="text-[15px] font-medium text-ink hover:text-signal transition-colors"
            >
              About
            </Link>

            <div className="h-6 w-px bg-rule" />

            <a
              href={COMPANY.phoneHref}
              className="flex items-center gap-2 text-[15px] font-medium text-ink hover:text-signal transition-colors"
              aria-label={`Call us at ${COMPANY.phone}`}
            >
              {openNow && (
                <span
                  aria-hidden
                  className="pulse-dot inline-block h-2 w-2 rounded-full bg-success"
                />
              )}
              {COMPANY.phone}
            </a>

            <Link href="/quote" className="btn-primary !min-h-[44px] !py-2.5 !px-5 text-[15px]">
              Get a Quote →
            </Link>
          </nav>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={COMPANY.phoneHref}
              className="flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-rule/40"
              aria-label={`Call ${COMPANY.phone}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-rule/40"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Spacer that header consumes */}
      <div aria-hidden className="h-[72px] md:h-[84px]" />

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-canvas shadow-2xl animate-in slide-in-from-right">
            <div className="flex h-[72px] items-center justify-between border-b border-rule px-5">
              <span className="font-serif text-xl font-semibold">
                {COMPANY.name}
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-rule/40"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-8">
              <div className="space-y-1">
                <p className="eyebrow mb-3">Services</p>
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-serif text-2xl text-ink hover:text-signal"
                  >
                    {s.name}
                  </Link>
                ))}
                <div className="my-6 h-px bg-rule" />
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-serif text-2xl text-ink hover:text-signal"
                >
                  All Services
                </Link>
                <Link
                  href="/areas"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-serif text-2xl text-ink hover:text-signal"
                >
                  Service Areas
                </Link>
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-serif text-2xl text-ink hover:text-signal"
                >
                  About
                </Link>
              </div>
            </nav>

            <div className="border-t border-rule p-5 space-y-3">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Get a Free Quote →
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="btn-secondary w-full"
                aria-label={`Call us at ${COMPANY.phone}`}
              >
                <Phone className="h-4 w-4" />
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
