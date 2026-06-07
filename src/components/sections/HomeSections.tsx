"use client";

import Image from "next/image";
import {
  InstagramLogo,
  LinkedinLogo,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

export function HomeSections() {
  return (
    <section className="bg-background text-foreground">
      <div
        id="story"
        className="relative overflow-hidden border-y border-white/5 bg-[#07131c]"
      >
        <div className="absolute inset-y-0 right-0 hidden w-[48%] md:block">
          <img
            src="/images/story/classroom-wide.jpeg"
            alt="Students learning together in a classroom"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#07131c_0%,rgba(7,19,28,0.7)_24%,rgba(7,19,28,0.12)_100%)]" />
        </div>

        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-6 py-24 md:px-8 md:py-32 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <EyebrowBadge>Company Overview</EyebrowBadge>
            <TypewriterHeading
              text="Shaping the future of learning"
              className="mt-6 font-sans text-[clamp(2.35rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
            />
            <div className="mt-6 inline-flex border border-accent/35 bg-accent-soft px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              MSME Recognised
            </div>
            <p className="mt-7 max-w-[62ch] text-base leading-8 text-zinc-300 md:text-lg">
              Acuity Learning Hub is an MSME-recognized EdTech startup
              developing an AI-powered personalized learning platform for school
              students. By combining educator expertise with artificial
              intelligence, we create engaging, scalable, and effective learning
              experiences. Our mission is to help educators extend their impact
              and make quality education accessible to every learner.
            </p>
          </div>
        </div>
      </div>

      <div
        id="founder"
        className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-24 md:px-8 md:py-32 lg:grid-cols-[0.82fr_1fr]"
      >
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
          <img
            src="/founder.jpeg"
            alt="Karunya Sakthivel, Founder of Acuity Learning Hub"
            className="aspect-[4/5] h-full w-full object-cover object-top"
          />
        </div>
        <div>
          <EyebrowBadge>About the Founder</EyebrowBadge>
          <TypewriterHeading
            text="Karunya Sakthivel"
            className="mt-6 font-sans text-[clamp(2.25rem,4.8vw,4.5rem)] font-semibold leading-[1.04] tracking-normal text-foreground"
          />
          <p className="mt-7 text-base leading-8 text-zinc-300 md:text-lg">
            Karunya Sakthivel is the Founder of Acuity Learning Hub and a
            passionate Computer Science Engineering student with experience in
            tutoring, business development, management, and digital marketing.
            With skills in Python, Machine Learning, and communication, she is
            dedicated to leveraging technology to create innovative AI-driven
            learning solutions.
          </p>
          <p className="mt-5 border-l-2 border-accent/70 pl-5 text-base leading-8 text-zinc-300 md:text-lg">
            Her vision is to build a learning ecosystem where technology
            empowers educators, making personalized, high-quality education
            accessible, scalable, and impactful for every student.
          </p>
        </div>
      </div>

      <div
        id="systems"
        className="border-y border-white/5 bg-[#0b1822] px-6 py-24 md:px-8 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <EyebrowBadge>Our Vision and Mission</EyebrowBadge>
          <TypewriterHeading
            text="Vision & Mission"
            className="mt-6 max-w-4xl font-sans text-[clamp(2.35rem,5vw,5rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Vision
              </h3>
              <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
                To build a learning ecosystem where technology empowers
                educators and makes personalized, high-quality education
                accessible, scalable, and impactful for every student.
              </p>
            </article>
            <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Mission
              </h3>
              <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
                To help students grow academically while building confidence and
                a lifelong love for learning through educator expertise and
                intelligent learning experiences.
              </p>
            </article>
          </div>
        </div>
      </div>

      <div
        id="contact"
        className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-24 md:px-8 md:py-32 lg:grid-cols-[1fr_0.82fr]"
      >
        <div className="max-w-[760px]">
          <EyebrowBadge>Contact</EyebrowBadge>
          <TypewriterHeading
            text="Connect With Us"
            className="mt-6 font-sans text-[clamp(2.35rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
          />
          <p className="mt-6 max-w-[56ch] text-base leading-8 text-zinc-300 md:text-lg">
            Follow Acuity Learning Hub for updates, learning stories, and the
            next steps in our education journey.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+919842743538"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent/45 bg-accent px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-[#65c6da]"
            >
              <Phone size={18} weight="bold" />
              98427 43538
            </a>
            <a
              href="https://chat.whatsapp.com/CvhyfCjAaQs2xvGl9gphJh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition hover:border-accent/60 hover:text-accent"
            >
              <WhatsappLogo size={18} weight="bold" />
              WhatsApp
            </a>
            <a
              href="https://www.linkedin.com/in/acuity-learning-hub-871102401"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition hover:border-accent/60 hover:text-accent"
            >
              <LinkedinLogo size={18} weight="bold" />
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/acuitylearninghub?igsh=MTFpaXdvZ29hOXhnZA=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition hover:border-accent/60 hover:text-accent"
            >
              <InstagramLogo size={18} weight="bold" />
              Instagram
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
          <Image
            src="/images/contact-notes.svg"
            alt="Contact icons for email, phone, and online messages"
            width={900}
            height={620}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
