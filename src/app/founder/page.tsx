import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

export default function FounderPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="mx-auto grid min-h-screen w-full max-w-[1400px] items-center gap-12 px-6 py-28 md:px-8 lg:grid-cols-[0.82fr_1fr]">
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
              <Image
                src="/founder.jpeg"
                alt="Karunya Sakthivel, Founder of Acuity Learning Hub"
                width={900}
                height={1125}
                priority
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="aspect-[4/5] h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="order-1 max-w-2xl lg:order-2">
            <EyebrowBadge>About the Founder</EyebrowBadge>
            <TypewriterHeading
              as="h1"
              text="Karunya Sakthivel"
              className="mt-6 font-sans text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[1.04] tracking-normal text-foreground"
            />
            <div className="mt-7 space-y-5 text-base leading-8 text-zinc-300 md:text-lg">
              <p>
                Karunya Sakthivel is the Founder of Acuity Learning Hub and a
                passionate Computer Science Engineering student with experience
                in tutoring, business development, management, and digital
                marketing.
              </p>
              <p>
                With skills in Python, Machine Learning, and communication, she
                is dedicated to leveraging technology to create innovative
                AI-driven learning solutions.
              </p>
            </div>
            <div className="mt-8 border-l-2 border-accent/70 pl-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Vision
              </h2>
              <p className="mt-4 text-base leading-8 text-zinc-300">
                Her vision is to build a learning ecosystem where technology
                empowers educators, making personalized, high-quality education
                accessible, scalable, and impactful for every student.
              </p>
              <p className="mt-4 text-base leading-8 text-zinc-300">
                Through Acuity Learning Hub, she aims to help students grow
                academically while building confidence and a lifelong love for
                learning.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
