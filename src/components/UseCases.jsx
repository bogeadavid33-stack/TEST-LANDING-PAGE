import { Container, Eyebrow, Reveal } from "./ui.jsx";

const useCases = [
  {
    tag: "Voice",
    title: "AI Receptionist",
    description:
      "An AI agent answers incoming calls, handles common questions, collects information, completes simple requests and transfers complex cases to employees.",
  },
  {
    tag: "Outreach",
    title: "Customer Follow-Up Agent",
    description:
      "An AI system automatically contacts customers by phone, SMS or email when an action is required — and follows up until the task is completed.",
  },
  {
    tag: "Documents",
    title: "Document Processing",
    description:
      "Documents arriving through email or internal systems are automatically classified, key information is extracted and the appropriate workflow is triggered.",
  },
  {
    tag: "Internal tools",
    title: "Internal Operations Assistant",
    description:
      "Employees interact with company information through a simple AI interface instead of manually searching across different systems.",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Use cases</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              What AI implementation actually looks like
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-base leading-relaxed text-ink/60">
              Concrete examples of the systems we design and deploy for our
              clients.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {useCases.map((useCase, i) => (
            <Reveal key={useCase.title} delay={(i % 2) * 80}>
              <article className="h-full rounded-2xl border border-ink/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lg hover:shadow-ink/5 sm:p-8">
                <span className="inline-block rounded-full border border-ink/10 bg-paper px-3 py-1 text-xs font-medium text-ink/60">
                  {useCase.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {useCase.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {useCase.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
