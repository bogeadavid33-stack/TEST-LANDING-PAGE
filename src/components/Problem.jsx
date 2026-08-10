import { Container, Eyebrow, Reveal } from "./ui.jsx";

const problems = [
  "Repetitive tasks consuming employee time",
  "Processes constantly falling behind",
  "Customer calls and messages overwhelming teams",
  "Information moved between systems by hand",
  "Teams doing work that could be automated",
  "AI ideas sitting on a roadmap, never getting built",
];

export default function Problem() {
  return (
    <section className="bg-ink py-24 text-white sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow dark>The real gap</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Most businesses don't need more AI ideas. They need someone to
                actually implement them.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
                Most companies already know AI matters. The hard part is figuring
                out where it creates real business value — and then turning that
                opportunity into a working system that fits how your team already
                operates. That's the part we do.
              </p>
            </Reveal>
          </div>

          <ul className="grid content-center gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {problems.map((problem, i) => (
              <Reveal as="li" key={problem} delay={i * 60}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-accent" />
                  <span className="text-sm leading-relaxed text-white/80">{problem}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
