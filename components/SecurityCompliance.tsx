const securityFeatures = [
  {
    title: "SOC 2 Type II",
    description: "Continuous monitoring of all five trust service criteria. Automated evidence collection and audit-ready reports at any time.",
    icon: "shield",
    highlight: true,
  },
  {
    title: "GDPR Compliance",
    description: "Full data mapping, consent management, DPIA automation, and data subject request handling built in.",
    icon: "globe",
    highlight: false,
  },
  {
    title: "HIPAA Ready",
    description: "BAA management, PHI tracking, access logging, and encryption controls designed for healthcare data.",
    icon: "heart",
    highlight: false,
  },
  {
    title: "ISO 27001",
    description: "Complete ISMS framework with risk assessment tools, policy templates, and continuous control monitoring.",
    icon: "certificate",
    highlight: true,
  },
  {
    title: "AES-256 Encryption",
    description: "Military-grade encryption for data at rest and in transit. Customer-managed keys and HSM support available.",
    icon: "lock",
    highlight: false,
  },
  {
    title: "Zero Trust Architecture",
    description: "Every request authenticated and authorized. Micro-segmentation, least-privilege access, and continuous verification.",
    icon: "fingerprint",
    highlight: false,
  },
  {
    title: "Penetration Testing",
    description: "Annual third-party pentests with remediation tracking. Continuous vulnerability scanning across your infrastructure.",
    icon: "scan",
    highlight: false,
  },
  {
    title: "Incident Response",
    description: "Automated breach detection, predefined playbooks, stakeholder notification, and post-mortem tracking.",
    icon: "siren",
    highlight: false,
  },
  {
    title: "Audit Logging",
    description: "Immutable, tamper-proof logs with 7-year retention. Real-time streaming to your SIEM. Full chain of custody.",
    icon: "scroll",
    highlight: false,
  },
  {
    title: "SSO & MFA",
    description: "SAML 2.0 and OIDC support. Hardware key authentication. Adaptive MFA with risk-based step-up.",
    icon: "key",
    highlight: false,
  },
  {
    title: "Data Residency",
    description: "Choose where your data lives. Multi-region deployment with automatic failover. Sovereignty compliance built in.",
    icon: "server",
    highlight: true,
  },
  {
    title: "Vendor Management",
    description: "Third-party risk scoring, automated security questionnaires, continuous monitoring of your supply chain.",
    icon: "vendor",
    highlight: false,
  },
];

export default function SecurityCompliance() {
  return (
    <section id="security" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Security & Compliance
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Security isn&apos;t a feature — it&apos;s our foundation
          </h2>
          <p className="text-lg text-muted">
            Built from the ground up with enterprise security requirements.
            Every layer hardened, every access point monitored.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {securityFeatures.map((feature) => (
            <div
              key={feature.title}
              className={`group rounded-2xl border p-6 transition-all hover:shadow-lg hover:shadow-accent/5 ${
                feature.highlight
                  ? "border-accent/30 bg-accent-subtle"
                  : "border-border bg-card hover:border-accent/20"
              }`}
            >
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                  feature.highlight ? "bg-accent/20" : "bg-accent/10"
                }`}
              >
                <SecurityIcon type={feature.icon} />
              </div>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent-subtle to-transparent p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
                Need a custom security review?
              </h3>
              <p className="text-muted">
                Our security team is available for detailed architecture reviews
                and custom compliance assessments.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 rounded-xl bg-accent px-6 py-3 font-semibold text-neutral-950 transition-colors hover:bg-accent-hover"
            >
              Request Security Review
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecurityIcon({ type }: { type: string }) {
  const p = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "shield":
      return (
        <svg {...p}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "globe":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...p}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7 7-7z" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "lock":
      return (
        <svg {...p}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
      );
    case "fingerprint":
      return (
        <svg {...p}>
          <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 018 4M5 19.5C5.5 18 6 15 6 12c0-3.5 2.5-6 6-6M12 12v6M17 6a6 6 0 01.87 3M9 3.4A6 6 0 006 12c0 5 2 7 2 7M22 12c0 5-2 8-4.5 10" />
        </svg>
      );
    case "scan":
      return (
        <svg {...p}>
          <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 6v1M12 17v1M6 12h1M17 12h1" />
        </svg>
      );
    case "siren":
      return (
        <svg {...p}>
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      );
    case "scroll":
      return (
        <svg {...p}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>
      );
    case "key":
      return (
        <svg {...p}>
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
        </svg>
      );
    case "server":
      return (
        <svg {...p}>
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <path d="M6 6h.01M6 18h.01" />
        </svg>
      );
    case "vendor":
      return (
        <svg {...p}>
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      );
    default:
      return null;
  }
}
