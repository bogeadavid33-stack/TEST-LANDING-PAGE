import { Container, Eyebrow, Reveal } from "./ui.jsx";

const stats = [
  { value: "100+", label: "Companies" },
  { value: "150+", label: "AI & Automation Projects" },
  { value: "2022", label: "Building since" },
];

const industries = [
  "Financial services",
  "Customer service",
  "Operations",
  "Professional services",
];

export default function Results() {
  return (
    <section id="about" className="bg-ink py-24 text-white sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow dark>Track record</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Implementation experience, not theory
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
              Since 2022 we have implemented AI systems across industries
              including financial services, customer service, operations and
              professional services — always with the goal of shipping something
              the business actually uses.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                <p className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/50">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-sm text-white/40">Industries:</span>
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/70"
              >
                {industry}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
