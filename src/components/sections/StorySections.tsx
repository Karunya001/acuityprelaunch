import Image from "next/image";

type StoryItem = {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  wide?: boolean;
};

const stories: StoryItem[] = [
  {
    number: "02",
    eyebrow: "Learning Systems",
    title: "A calm space for curiosity.",
    body: "Students, tools, and ideas are placed at the center. The layout stays simple so the images can carry the story.",
    image: "/images/story/classroom-wide.jpeg",
    alt: "Students seated in a classroom",
    wide: true,
  },
  {
    number: "03",
    eyebrow: "Human Focus",
    title: "Real faces, real energy.",
    body: "This section keeps the tone warm and direct, using a strong portrait-style image instead of heavy animation.",
    image: "/images/story/children-smiling.jpeg",
    alt: "Students smiling together",
  },
  {
    number: "04",
    eyebrow: "Technology",
    title: "Machines that invite thinking.",
    body: "Robotics and strategy give the page a smart, future-facing rhythm while still feeling grounded.",
    image: "/images/story/robot-chess.jpeg",
    alt: "A robotic arm beside a chess board",
  },
  {
    number: "05",
    eyebrow: "Creation Desk",
    title: "Work happens in the details.",
    body: "A clean workspace image connects the cinematic first screen to the practical systems behind the experience.",
    image: "/images/story/developer-desk.jpeg",
    alt: "A developer desk with code on a monitor",
  },
  {
    number: "06",
    eyebrow: "Data Signal",
    title: "Numbers become direction.",
    body: "The darker portrait adds contrast near the end of the page and keeps the visual language sharp.",
    image: "/images/story/data-portrait.jpeg",
    alt: "A portrait with projected numbers",
  },
  {
    number: "07",
    eyebrow: "Interface",
    title: "The system stays approachable.",
    body: "A close robot detail closes the sequence with a clean technology cue before the footer.",
    image: "/images/story/robot-close.jpeg",
    alt: "A close-up of a small robot",
  },
];

export function StorySections() {
  return (
    <section id="story" className="bg-background text-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-8 md:py-28">
        <div className="mb-14 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
            Sections 02-07
          </p>
          <h2 className="mt-4 font-sans text-4xl font-semibold leading-tight tracking-normal md:text-6xl">
            A normal page flow with selected images.
          </h2>
        </div>

        <div className="space-y-20 md:space-y-28">
          {stories.map((story, index) => (
            <article
              key={story.number}
              id={story.number === "04" ? "systems" : undefined}
              className={`grid items-center gap-8 md:gap-12 ${
                story.wide
                  ? "lg:grid-cols-[0.85fr_1.15fr]"
                  : "lg:grid-cols-2"
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]">
                  <span className="text-accent">{story.number}</span>
                  <span className="h-px w-10 bg-white/20" />
                  <span className="text-zinc-500">{story.eyebrow}</span>
                </div>
                <h3 className="mt-5 max-w-[12ch] font-sans text-3xl font-semibold leading-tight tracking-normal md:text-5xl">
                  {story.title}
                </h3>
                <p className="mt-5 max-w-[48ch] text-base leading-7 text-zinc-400 md:text-lg">
                  {story.body}
                </p>
              </div>

              <div
                className={`relative overflow-hidden border border-white/10 bg-zinc-950 ${
                  story.wide ? "aspect-[16/10]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={story.image}
                  alt={story.alt}
                  fill
                  sizes={
                    story.wide
                      ? "(min-width: 1024px) 58vw, 100vw"
                      : "(min-width: 1024px) 50vw, 100vw"
                  }
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
