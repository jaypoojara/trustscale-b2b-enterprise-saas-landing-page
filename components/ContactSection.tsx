"use client";

import { useState } from "react";

const companySizes = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1000+ employees",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    size: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-dark py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-hover">
                Get Started
              </span>
            </div>
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to build trust at enterprise scale?
            </h2>
            <p className="mb-8 text-lg text-muted">
              Talk to our team to get a custom demo, security review, and
              pricing tailored to your organization.
            </p>

            {/* Benefits List */}
            <ul className="space-y-4">
              {[
                "14-day free trial — no credit card required",
                "Custom onboarding and dedicated CSM",
                "Compliance-ready in weeks, not months",
                "100% money-back guarantee for 30 days",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-foreground"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Trust Signals */}
            <div className="mt-10 flex items-center gap-6 border-t border-border pt-8">
              <div className="text-center">
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
                  500+
                </div>
                <div className="text-xs text-muted">Companies</div>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="text-center">
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
                  98%
                </div>
                <div className="text-xs text-muted">Retention Rate</div>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="text-center">
                <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-foreground">
                  4.9/5
                </div>
                <div className="text-xs text-muted">G2 Rating</div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-2xl border border-border bg-card p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-display)] text-xl font-bold text-foreground">
                  Thank you!
                </h3>
                <p className="text-muted">
                  Our team will reach out within 24 hours to schedule your
                  personalized demo.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                    placeholder="john@company.com"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Company
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                      placeholder="Acme Inc."
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Company Size
                    </label>
                    <select
                      required
                      value={formData.size}
                      onChange={(e) =>
                        setFormData({ ...formData, size: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                    >
                      <option value="" disabled className="bg-card">
                        Select size
                      </option>
                      {companySizes.map((size) => (
                        <option
                          key={size}
                          value={size}
                          className="bg-card"
                        >
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    How can we help?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/50"
                    placeholder="Tell us about your compliance needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-accent-hover"
                >
                  Request a Demo
                </button>

                <p className="text-center text-xs text-muted">
                  By submitting, you agree to our{" "}
                  <a href="#" className="underline hover:text-foreground">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline hover:text-foreground">
                    Terms of Service
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
