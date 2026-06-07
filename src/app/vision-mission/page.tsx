import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

export default function VisionMissionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="border-y border-white/5 bg-[#0b1822] px-6 py-28 md:px-8 md:py-36">
          <div className="mx-auto max-w-[1400px]">
            <EyebrowBadge>Our Vision and Mission</EyebrowBadge>
            <TypewriterHeading
              as="h1"
              text="Vision & Mission"
              className="mt-6 max-w-4xl font-sans text-[clamp(2.5rem,5.4vw,5.4rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
            />

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Vision
                </h2>
                <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
                  To build a learning ecosystem where technology empowers
                  educators and makes personalized, high-quality education
                  accessible, scalable, and impactful for every student.
                </p>
              </article>

              <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6 md:p-8">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Mission
                </h2>
                <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
                  To help students grow academically while building confidence
                  and a lifelong love for learning through educator expertise and
                  intelligent learning experiences.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
