export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="grid-pattern radial-glow absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">
              Trusted by 500+ Enterprise Teams
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Enterprise Security{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-300 bg-clip-text text-transparent">
              Infrastructure
            </span>{" "}
            That Scales With You
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted sm:text-xl">
            Automate compliance, protect customer data, and prove trust to
            enterprise buyers — all from one platform. SOC 2, GDPR, and HIPAA
            ready in weeks, not months.
          </p>

          {/* CTAs */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-neutral-950 shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30"
            >
              Start Free Trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 text-base font-semibold text-foreground transition-all hover:border-accent/30 hover:bg-accent-subtle"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Book a Demo
            </a>
          </div>
        </div>

        {/* Trust Badges Row */}
        <div className="mx-auto mt-16 max-w-3xl">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted">
            Certified & Compliant
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { name: "SOC 2 Type II", icon: "shield-check" },
              { name: "GDPR", icon: "globe" },
              { name: "HIPAA", icon: "heart-pulse" },
              { name: "ISO 27001", icon: "lock" },
              { name: "CCPA", icon: "file-check" },
            ].map((badge) => (
              <div
                key={badge.name}
                className="flex items-center gap-2 rounded-lg border border-border bg-card/80 px-4 py-2.5 shadow-sm"
              >
                <BadgeIcon type={badge.icon} />
                <span className="text-sm font-semibold text-foreground">
                  {badge.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-border">
          {[
            { value: "99.99%", label: "Uptime SLA" },
            { value: "500+", label: "Enterprise Clients" },
            { value: "$2.4B", label: "Data Protected" },
          ].map((stat) => (
            <div key={stat.label} className="px-4 text-center sm:px-8">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-muted sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BadgeIcon({ type }: { type: string }) {
  const iconProps = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "shield-check":
      return (
        <svg {...iconProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "globe":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      );
    case "heart-pulse":
      return (
        <svg {...iconProps}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z" />
          <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
      );
    case "lock":
      return (
        <svg {...iconProps}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
      );
    case "file-check":
      return (
        <svg {...iconProps}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M9 15l2 2 4-4" />
        </svg>
      );
    default:
      return null;
  }
}
