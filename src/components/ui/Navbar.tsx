"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AcuityLogo } from "@/components/ui/AcuityLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-2xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-350 items-center justify-between px-6 py-4 md:px-8 md:py-5">
        <Link
          href="/"
          className="flex items-center gap-3 text-foreground"
          aria-label="Acuity Learning Hub"
        >
          <AcuityLogo hideTaglineOnMobile className="text-foreground" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {[
            ["Overview", "/company-overview"],
            ["Founder", "/founder"],
            ["Vision", "/vision-mission"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-300 transition hover:text-accent"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
