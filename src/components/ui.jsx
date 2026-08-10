import { useEffect, useRef, useState } from "react";

/** Constrained page column with consistent horizontal padding. */
export function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Wraps content in a scroll-triggered fade-up animation.
 * `delay` (ms) staggers items inside the same section.
 */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { "--reveal-delay": `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase label that introduces a section. */
export function Eyebrow({ dark = false, children }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
        dark ? "text-white/50" : "text-ink/50"
      }`}
    >
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-[2px] bg-accent align-middle" />
      {children}
    </p>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const buttonVariants = {
  primary:
    "bg-ink text-white hover:bg-ink-soft hover:-translate-y-0.5 shadow-sm hover:shadow-md",
  inverted:
    "bg-white text-ink hover:bg-paper hover:-translate-y-0.5 shadow-sm hover:shadow-md",
  ghost:
    "border border-ink/15 text-ink hover:border-ink/40 hover:-translate-y-0.5 bg-transparent",
  ghostDark:
    "border border-white/25 text-white hover:border-white/60 hover:-translate-y-0.5 bg-transparent",
};

export function Button({ href, variant = "primary", className = "", children, ...props }) {
  return (
    <a
      href={href}
      className={`${buttonBase} ${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
