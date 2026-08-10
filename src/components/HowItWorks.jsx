import { Container, Eyebrow, Reveal } from "./ui.jsx";

const steps = [
  {
    number: "01",
    title: "Find the opportunity",
    description:
      "We understand the business, current processes and bottlenecks — and identify where AI could create the largest impact.",
  },
  {
    number: "02",
    title: "Design the solution",
    description:
      "We map the workflow, integrations, requirements and expected outcome before any development starts.",
  },
  {
    number: "03",
    title: "Build and deploy",
    description:
      "Our team builds, tests, integrates and deploys the system into your existing operations.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-ink/8 bg-white py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              From opportunity to working system
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Connecting line across the steps on desktop. */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-ink/10 md:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 120}>
              <div className="relative">
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-paper text-sm font-bold text-accent">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-ink/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
