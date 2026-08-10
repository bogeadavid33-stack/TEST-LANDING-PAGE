import { site } from "../siteConfig.js";
import { ArrowIcon, Button, Container, Reveal } from "./ui.jsx";

export default function FinalCta() {
  return (
    <section id="book" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            {/* Subtle dot texture in the card background. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage: "linear-gradient(to bottom, black, transparent 75%)",
                WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
              }}
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Not sure where AI fits into your business?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/60">
                We'll look at your current operations, identify practical AI
                opportunities and help you understand what would actually be
                worth building — before you commit to anything.
              </p>
              <div className="mt-9">
                {/* PLACEHOLDER: site.bookingUrl currently points at this section.
                    Replace it in src/siteConfig.js with your real booking link. */}
                <Button href={site.bookingUrl} variant="inverted">
                  Book an AI Assessment
                  <ArrowIcon />
                </Button>
              </div>
              <p className="mt-5 text-xs text-white/40">
                Free assessment call · No obligation
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
