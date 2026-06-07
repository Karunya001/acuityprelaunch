"use client";

import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { HudFrame } from "@/components/ui/HudFrame";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

const VIDEO_SRC = "/videos/aoa-the-eye-header-1440p.mp4";

export function Hero() {
  return (
    <section className="relative min-h-[92svh] overflow-hidden bg-background">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Atmospheric cinematic header video"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,11,0.88)_0%,rgba(10,10,11,0.58)_42%,rgba(10,10,11,0.2)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_65%_at_70%_18%,rgba(42,154,184,0.18),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/65 to-transparent" />

      <div className="pointer-events-none absolute left-6 top-24 text-accent md:left-10 md:top-28">
        <HudFrame corner="tl" size={30} />
      </div>
      <div className="pointer-events-none absolute right-6 top-24 text-accent md:right-10 md:top-28">
        <HudFrame corner="tr" size={30} />
      </div>
      <div className="pointer-events-none absolute bottom-16 left-6 text-accent md:left-10">
        <HudFrame corner="bl" size={30} />
      </div>
      <div className="pointer-events-none absolute bottom-16 right-6 text-accent md:right-10">
        <HudFrame corner="br" size={30} />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-[1400px] flex-col justify-end px-6 pb-16 pt-28 md:px-8 md:pb-20 lg:pb-24">
        <div className="max-w-[760px]">
          <EyebrowBadge>AOA // ACUITY LEARNING HUB</EyebrowBadge>

          <TypewriterHeading
            as="h1"
            text="Acuity Learning Hub"
            className="mt-6 max-w-[22ch] font-sans text-[clamp(3.25rem,9vw,8.5rem)] font-semibold leading-[0.92] tracking-normal text-foreground/50"
          />

          <p className="mt-6 max-w-[48ch] font-sans text-base leading-7 text-zinc-300 md:text-lg">
            Acuity Learning Hub creates AI-powered, personalized learning
            experiences for school students, blending educator expertise with
            intelligent tools that support progress, motivation, and growth.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#systems"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/55 bg-accent px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition duration-200 hover:bg-[#65c6da] active:translate-y-px"
            >
              Enter
              <ArrowUpRight
                size={15}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#story"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur-md transition duration-200 hover:bg-white/[0.12] active:translate-y-px"
            >
              Scroll
              <ArrowDown
                size={15}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
