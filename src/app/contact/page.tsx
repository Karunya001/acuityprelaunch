import Image from "next/image";
import {
  InstagramLogo,
  LinkedinLogo,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="mx-auto grid min-h-screen max-w-[1400px] items-center gap-10 px-6 py-28 md:px-8 lg:grid-cols-[1fr_0.82fr]">
          <div className="max-w-[760px]">
            <EyebrowBadge>Contact</EyebrowBadge>
            <TypewriterHeading
              as="h1"
              text="Connect With Us"
              className="mt-6 font-sans text-[clamp(2.5rem,5.4vw,5.4rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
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
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
