"use client";

import { useState } from "react";

const plans = [
  {
    name: "Growth",
    description: "For startups getting compliance-ready",
    monthlyPrice: 499,
    annualPrice: 399,
    highlight: false,
    cta: "Start Free Trial",
    ctaHref: "#contact",
    features: [
      "Up to 50 employees",
      "1 compliance framework",
      "Automated evidence collection",
      "Basic integrations (10+)",
      "Email support",
      "Quarterly compliance reports",
      "Basic risk assessments",
    ],
  },
  {
    name: "Business",
    description: "For growing companies scaling trust",
    monthlyPrice: 1299,
    annualPrice: 999,
    highlight: true,
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaHref: "#contact",
    features: [
      "Up to 250 employees",
      "3 compliance frameworks",
      "AI-powered monitoring",
      "All integrations (50+)",
      "Priority support + Slack",
      "Real-time compliance dashboard",
      "Vendor risk management",
      "Custom policies & controls",
      "Dedicated CSM",
    ],
  },
  {
    name: "Enterprise",
    description: "For large organizations with complex needs",
    monthlyPrice: null,
    annualPrice: null,
    highlight: false,
    cta: "Contact Sales",
    ctaHref: "#contact",
    features: [
      "Unlimited employees",
      "All compliance frameworks",
      "Custom framework builder",
      "Custom integrations + API",
      "24/7 dedicated support",
      "On-premise deployment option",
      "Advanced threat detection",
      "Custom SLA",
      "Security architecture review",
      "Executive reporting",
      "Multi-entity management",
    ],
  },
];

const comparisonFeatures = [
  { name: "Employees", growth: "Up to 50", business: "Up to 250", enterprise: "Unlimited" },
  { name: "Compliance Frameworks", growth: "1", business: "3", enterprise: "All + Custom" },
  { name: "Automated Evidence Collection", growth: true, business: true, enterprise: true },
  { name: "AI-Powered Monitoring", growth: false, business: true, enterprise: true },
  { name: "Custom Controls", growth: false, business: true, enterprise: true },
  { name: "Vendor Risk Management", growth: false, business: true, enterprise: true },
  { name: "API Access", growth: false, business: "Limited", enterprise: "Full" },
  { name: "SSO / SAML", growth: false, business: true, enterprise: true },
  { name: "Custom Integrations", growth: false, business: false, enterprise: true },
  { name: "On-Premise Deployment", growth: false, business: false, enterprise: true },
  { name: "Dedicated CSM", growth: false, business: true, enterprise: true },
  { name: "SLA", growth: "99.9%", business: "99.95%", enterprise: "Custom" },
  { name: "Support", growth: "Email", business: "Priority + Slack", enterprise: "24/7 Dedicated" },
  { name: "Data Retention", growth: "1 year", business: "3 years", enterprise: "7+ years" },
];

export default function PricingTable() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Pricing
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Transparent pricing that scales with you
          </h2>
          <p className="text-lg text-muted">
            Start with a 14-day free trial. No credit card required. Cancel
            anytime.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="mb-12 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted"}`}
          >
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative h-7 w-12 rounded-full transition-colors ${
              annual ? "bg-accent" : "bg-border"
            }`}
            aria-label="Toggle annual billing"
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                annual ? "left-[calc(100%-1.625rem)]" : "left-0.5"
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted"}`}
          >
            Annual
          </span>
          {annual && (
            <span className="rounded-full bg-highlight/10 px-2 py-0.5 text-xs font-semibold text-highlight">
              Save 20%
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                plan.highlight
                  ? "border-accent bg-card shadow-xl shadow-accent/10"
                  : "border-border bg-card"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-neutral-950">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-1 font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.monthlyPrice !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-foreground">
                      ${annual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-sm text-muted">/month</span>
                  </div>
                ) : (
                  <div>
                    <span className="font-[family-name:var(--font-display)] text-4xl font-bold text-foreground">
                      Custom
                    </span>
                    <p className="mt-1 text-sm text-muted">
                      Tailored to your organization
                    </p>
                  </div>
                )}
              </div>

              <a
                href={plan.ctaHref}
                className={`mb-6 block rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? "bg-accent text-neutral-950 hover:bg-accent-hover"
                    : "border border-border bg-background text-foreground hover:border-accent/30 hover:bg-accent-subtle"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 shrink-0"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Feature Comparison Matrix */}
        <div className="mx-auto mt-20 max-w-5xl">
          <h3 className="mb-8 text-center font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
            Compare all features
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-surface/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Growth
                  </th>
                  <th className="border-x border-accent/20 bg-accent-subtle/50 px-6 py-4 text-center text-sm font-semibold text-accent">
                    Business
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr
                    key={row.name}
                    className={i < comparisonFeatures.length - 1 ? "border-b border-border" : ""}
                  >
                    <td className="px-6 py-3.5 text-sm font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <CellValue value={row.growth} />
                    </td>
                    <td className="border-x border-accent/10 bg-accent-subtle/30 px-6 py-3.5 text-center">
                      <CellValue value={row.business} />
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <CellValue value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "boolean") {
    return value ? (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ) : (
      <span className="text-sm text-muted/40">—</span>
    );
  }
  return <span className="text-sm font-medium text-muted">{value}</span>;
}
