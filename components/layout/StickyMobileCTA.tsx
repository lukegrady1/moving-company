"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/data/company";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Don't show on the quote page itself
  if (pathname?.startsWith("/quote")) return null;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30 flex gap-2 border-t border-rule bg-canvas/95 backdrop-blur-sm p-3 lg:hidden transition-all duration-300",
        show ? "translate-y-0" : "translate-y-full"
      )}
      aria-hidden={!show}
    >
      <Link
        href="/quote"
        className="btn-primary flex-1 !min-h-[48px] !py-2.5"
        tabIndex={show ? 0 : -1}
      >
        Get a Quote →
      </Link>
      <a
        href={COMPANY.phoneHref}
        className="btn-secondary flex-1 !min-h-[48px] !py-2.5"
        aria-label={`Call ${COMPANY.phone}`}
        tabIndex={show ? 0 : -1}
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
    </div>
  );
}
