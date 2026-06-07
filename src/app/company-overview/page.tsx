import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { TypewriterHeading } from "@/components/ui/TypewriterHeading";

export default function CompanyOverviewPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <section className="relative overflow-hidden bg-[#07131c] pt-28">
          <div className="absolute inset-y-0 right-0 hidden w-[48%] md:block">
            <img
              src="/images/story/classroom-wide.jpeg"
              alt="Students learning together in a classroom"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#07131c_0%,rgba(7,19,28,0.75)_26%,rgba(7,19,28,0.08)_100%)]" />
          </div>

          <div className="relative mx-auto grid min-h-screen max-w-[1400px] items-center gap-10 px-6 py-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <EyebrowBadge>Company Overview</EyebrowBadge>
              <TypewriterHeading
                as="h1"
                text="Shaping the future of learning"
                className="mt-6 font-sans text-[clamp(2.5rem,5.4vw,5.4rem)] font-semibold leading-[1.02] tracking-normal text-foreground"
              />
              <div className="mt-6 inline-flex border border-accent/35 bg-accent-soft px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                MSME Recognised
              </div>
              <div className="mt-7 space-y-6 text-base leading-8 text-zinc-300 md:text-lg">
                <p>
                  Acuity Learning Hub is an MSME-recognized EdTech startup
                  developing an AI-powered personalized learning platform for
                  school students.
                </p>
                <p>
                  By combining educator expertise with artificial intelligence,
                  we create engaging, scalable, and effective learning
                  experiences.
                </p>
                <p>
                  Our mission is to help educators extend their impact and make
                  quality education accessible to every learner.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
