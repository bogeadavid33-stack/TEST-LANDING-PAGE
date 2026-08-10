import { Container, Eyebrow, Reveal } from "./ui.jsx";

const iconProps = {
  className: "h-5 w-5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const solutions = [
  {
    title: "AI Voice Agents",
    description:
      "Automate inbound and outbound calls for customer service, sales, follow-ups, reminders and operational workflows.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 4h3.5l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
      </svg>
    ),
  },
  {
    title: "AI Workflow Automation",
    description:
      "Connect existing tools and automate repetitive processes across departments.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="6" height="6" rx="1.5" />
        <rect x="15" y="15" width="6" height="6" rx="1.5" />
        <path d="M9 6h5a4 4 0 0 1 4 4v2M15 18h-5a4 4 0 0 1-4-4v-2" />
      </svg>
    ),
  },
  {
    title: "Internal AI Tools",
    description:
      "Custom applications that help employees search, analyse, process or act on business information.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M7 9l3 3-3 3M12.5 15H17" />
      </svg>
    ),
  },
  {
    title: "Document & Data Automation",
    description:
      "Extract, classify, understand and process documents or business data automatically.",
    icon: (
      <svg {...iconProps}>
        <path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-6-6Z" />
        <path d="M13 3v6h6M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    title: "AI Customer Support",
    description:
      "Automate common customer conversations while escalating situations that require a human.",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.6A8 8 0 1 1 21 12Z" />
        <path d="M9 11.5h.01M13 11.5h.01M17 11.5h.01" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    title: "Custom AI Applications",
    description:
      "Turn an internal idea or business problem into a fully functional AI-powered application.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <path d="M17 14v6M14 17h6" />
      </svg>
    ),
  },
];

export default function WhatWeBuild() {
  return (
    <section id="what-we-build" className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>What we build</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              AI systems built for real operations
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-base leading-relaxed text-ink/60">
              Every solution is designed around your existing processes, tools
              and team — then built, integrated and deployed by us.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, i) => (
            <Reveal key={solution.title} delay={(i % 3) * 80}>
              <article className="group h-full rounded-2xl border border-ink/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lg hover:shadow-ink/5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                  {solution.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {solution.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                  {solution.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
