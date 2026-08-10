import { site } from "../siteConfig.js";
import { ArrowIcon, Button, Container, Reveal } from "./ui.jsx";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Faint dot grid, fading out toward the bottom of the hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(11,11,12,0.10) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black 5%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 5%, transparent 80%)",
        }}
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-medium text-ink/60">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              AI implementation for established businesses
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Turn AI Into Something Your Business Actually Uses.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">
              Commerit helps businesses find where AI creates real value — then
              builds, integrates and deploys the solution inside your existing
              operations. Not slide decks. Working systems.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={site.bookingUrl} className="w-full sm:w-auto">
                Book an AI Assessment
                <ArrowIcon />
              </Button>
              <Button href="#what-we-build" variant="ghost" className="w-full sm:w-auto">
                See What We Build
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-10 text-sm text-ink/50">
              <span className="font-semibold text-ink">100+ companies</span> served
              <span className="mx-3 text-ink/20">·</span>
              <span className="font-semibold text-ink">150+ AI projects</span> delivered
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
