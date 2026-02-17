const logos = [
  "Stripe",
  "Shopify",
  "Notion",
  "Figma",
  "Linear",
  "Vercel",
  "Datadog",
  "HashiCorp",
  "Twilio",
  "Cloudflare",
  "MongoDB",
  "Elastic",
  "PagerDuty",
  "Okta",
  "Confluent",
  "Snyk",
];

const logosRow2 = [
  "Salesforce",
  "HubSpot",
  "Zendesk",
  "Atlassian",
  "GitLab",
  "Postman",
  "Airtable",
  "Miro",
  "Loom",
  "Calendly",
  "Amplitude",
  "LaunchDarkly",
  "Segment",
  "Braze",
  "Census",
  "Fivetran",
];

export default function LogoMarquee() {
  return (
    <section className="border-y border-border bg-surface/50 py-14">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-muted">
          Trusted by industry-leading companies worldwide
        </p>
      </div>

      <div className="marquee-container space-y-6">
        {/* Row 1 - Left to right */}
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex w-max gap-8">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={`r1-${i}`}
                className="flex h-12 shrink-0 items-center rounded-lg border border-border bg-card px-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="whitespace-nowrap text-sm font-semibold text-muted">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right to left */}
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee-reverse flex w-max gap-8">
            {[...logosRow2, ...logosRow2].map((name, i) => (
              <div
                key={`r2-${i}`}
                className="flex h-12 shrink-0 items-center rounded-lg border border-border bg-card px-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="whitespace-nowrap text-sm font-semibold text-muted">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
