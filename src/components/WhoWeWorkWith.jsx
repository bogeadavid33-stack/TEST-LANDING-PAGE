import { Container, Eyebrow, Reveal } from "./ui.jsx";

const profiles = [
  "Businesses with repetitive operational processes",
  "Companies with customer service or sales teams",
  "Teams handling large volumes of calls, messages or documents",
  "Businesses wanting to build internal AI tools",
  "Companies with an AI initiative but no internal team to implement it",
];

function CheckIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export default function WhoWeWorkWith() {
  return (
    <section className="border-y border-ink/8 bg-white py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow>Who we work with</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Built for established businesses
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/60">
                Commerit is best suited for businesses that already have
                established operations and want to use AI to improve them — not
                startups looking for a product idea.
              </p>
            </Reveal>
          </div>

          <ul className="grid content-center gap-3">
            {profiles.map((profile, i) => (
              <Reveal as="li" key={profile} delay={i * 60}>
                <div className="flex items-start gap-3.5 rounded-xl border border-ink/8 bg-paper px-5 py-4">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <CheckIcon />
                  </span>
                  <span className="text-sm leading-relaxed text-ink/80">
                    {profile}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
