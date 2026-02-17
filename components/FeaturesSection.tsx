const features = [
  {
    title: "Automated Compliance",
    description:
      "Continuously monitor your infrastructure against SOC 2, GDPR, HIPAA, and ISO 27001 frameworks. Get audit-ready in weeks with automated evidence collection.",
    icon: "clipboard-check",
    span: "lg:col-span-2",
  },
  {
    title: "Real-Time Threat Detection",
    description:
      "AI-powered monitoring detects anomalies and potential breaches before they escalate. 24/7 alerting with 99.9% accuracy.",
    icon: "radar",
    span: "lg:col-span-1",
  },
  {
    title: "Access Management",
    description:
      "Granular role-based access controls with SSO integration. Track who accessed what, when, and from where.",
    icon: "users-key",
    span: "lg:col-span-1",
  },
  {
    title: "Data Encryption",
    description:
      "End-to-end AES-256 encryption for data at rest and in transit. Hardware security module support. Zero-knowledge architecture available.",
    icon: "encrypt",
    span: "lg:col-span-2",
  },
  {
    title: "Audit Trail",
    description:
      "Immutable audit logs with 7-year retention. Every action timestamped and attributable. Export-ready for auditors.",
    icon: "scroll",
    span: "lg:col-span-1",
  },
  {
    title: "Vendor Risk Management",
    description:
      "Assess and monitor third-party vendor risk scores. Automated questionnaires and continuous scanning.",
    icon: "building",
    span: "lg:col-span-1",
  },
  {
    title: "Incident Response",
    description:
      "Predefined playbooks, automated workflows, and one-click breach notifications. Reduce MTTR by 80%.",
    icon: "alert",
    span: "lg:col-span-1",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Platform Features
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to build trust at scale
          </h2>
          <p className="text-lg text-muted">
            One platform to manage compliance, security, and privacy across your
            entire organization.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`group rounded-2xl border border-border bg-card p-7 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${feature.span}`}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
                <FeatureIcon type={feature.icon} />
              </div>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ type }: { type: string }) {
  const p = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "clipboard-check":
      return (
        <svg {...p}>
          <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case "radar":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 2v4M12 18v4" />
        </svg>
      );
    case "users-key":
      return (
        <svg {...p}>
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 11h-6M19 8v6" />
        </svg>
      );
    case "encrypt":
      return (
        <svg {...p}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" />
          <circle cx="12" cy="16" r="1" />
        </svg>
      );
    case "scroll":
      return (
        <svg {...p}>
          <path d="M8 21h12a2 2 0 002-2v-2H10v2a2 2 0 01-2 2zm0 0a2 2 0 01-2-2V5a2 2 0 012-2h8l4 4v10" />
          <path d="M12 11h4M12 7h1" />
        </svg>
      );
    case "building":
      return (
        <svg {...p}>
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
        </svg>
      );
    case "alert":
      return (
        <svg {...p}>
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" />
        </svg>
      );
    default:
      return null;
  }
}
