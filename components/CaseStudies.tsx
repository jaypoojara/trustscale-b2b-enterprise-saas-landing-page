const caseStudies = [
  {
    company: "FinanceFlow",
    industry: "Financial Services",
    logo: "FF",
    color: "bg-blue-500/10 text-blue-500",
    metric: "3.2x",
    metricLabel: "Faster Audit Completion",
    description:
      "Reduced SOC 2 audit preparation from 6 months to under 6 weeks. Automated 90% of evidence collection across 200+ controls.",
    quote:
      "TrustScale turned our compliance process from a yearly nightmare into a continuous, automated workflow.",
    author: "Sarah Chen",
    role: "VP of Security, FinanceFlow",
    stats: [
      { value: "90%", label: "Less Manual Work" },
      { value: "6 wks", label: "Audit Ready" },
    ],
  },
  {
    company: "MediConnect",
    industry: "Healthcare Tech",
    logo: "MC",
    color: "bg-rose-500/10 text-rose-500",
    metric: "$4.2M",
    metricLabel: "Saved Annually",
    description:
      "Achieved HIPAA compliance in record time and eliminated 3 FTE positions previously dedicated to manual compliance tracking.",
    quote:
      "We went from dreading compliance reviews to actually looking forward to showing auditors our dashboard.",
    author: "Dr. Michael Torres",
    role: "CTO, MediConnect",
    stats: [
      { value: "100%", label: "HIPAA Compliant" },
      { value: "3 FTEs", label: "Reallocated" },
    ],
  },
  {
    company: "ScaleOps",
    industry: "DevOps Platform",
    logo: "SO",
    color: "bg-violet-500/10 text-violet-500",
    metric: "47%",
    metricLabel: "Revenue Increase",
    description:
      "Unlocked enterprise deals worth $12M+ by achieving SOC 2 Type II and ISO 27001 certifications through TrustScale's automated platform.",
    quote:
      "Enterprise prospects used to walk away at the security questionnaire stage. Now we close them in half the time.",
    author: "Alex Rivera",
    role: "CEO, ScaleOps",
    stats: [
      { value: "$12M+", label: "Enterprise Deals" },
      { value: "2x", label: "Faster Sales Cycle" },
    ],
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="bg-surface/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Case Studies
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Real results from real companies
          </h2>
          <p className="text-lg text-muted">
            See how organizations across industries use TrustScale to accelerate
            compliance and close enterprise deals faster.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <div
              key={study.company}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              {/* Header */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold ${study.color}`}
                  >
                    {study.logo}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {study.company}
                    </h3>
                    <p className="text-xs text-muted">{study.industry}</p>
                  </div>
                </div>
              </div>

              {/* Key Metric */}
              <div className="mb-5 rounded-xl bg-accent-subtle p-4">
                <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-accent">
                  {study.metric}
                </div>
                <p className="text-sm font-medium text-foreground">
                  {study.metricLabel}
                </p>
              </div>

              {/* Description */}
              <p className="mb-5 text-sm leading-relaxed text-muted">
                {study.description}
              </p>

              {/* Mini Stats */}
              <div className="mb-5 grid grid-cols-2 gap-3">
                {study.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-border px-3 py-2 text-center"
                  >
                    <div className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <div className="mt-auto border-t border-border pt-5">
                <p className="mb-3 text-sm italic text-muted">
                  &ldquo;{study.quote}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {study.author}
                  </p>
                  <p className="text-xs text-muted">{study.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
