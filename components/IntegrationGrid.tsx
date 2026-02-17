const integrationCategories = [
  {
    category: "CRM & Sales",
    integrations: [
      "Salesforce",
      "HubSpot",
      "Pipedrive",
      "Close",
      "Copper",
      "Freshsales",
    ],
  },
  {
    category: "DevOps & Engineering",
    integrations: [
      "GitHub",
      "GitLab",
      "Jira",
      "Linear",
      "PagerDuty",
      "Datadog",
    ],
  },
  {
    category: "Cloud Infrastructure",
    integrations: ["AWS", "Google Cloud", "Azure", "Vercel", "Cloudflare", "DigitalOcean"],
  },
  {
    category: "Identity & Access",
    integrations: ["Okta", "Auth0", "OneLogin", "JumpCloud", "Azure AD", "Google Workspace"],
  },
  {
    category: "Communication",
    integrations: ["Slack", "Microsoft Teams", "Zoom", "Discord", "Google Meet", "Loom"],
  },
  {
    category: "HR & People",
    integrations: [
      "BambooHR",
      "Rippling",
      "Gusto",
      "Workday",
      "Lattice",
      "Deel",
    ],
  },
  {
    category: "Finance & Billing",
    integrations: [
      "Stripe",
      "QuickBooks",
      "Xero",
      "Bill.com",
      "Brex",
      "Ramp",
    ],
  },
  {
    category: "Data & Analytics",
    integrations: [
      "Snowflake",
      "BigQuery",
      "Segment",
      "Amplitude",
      "Mixpanel",
      "Looker",
    ],
  },
  {
    category: "Productivity",
    integrations: [
      "Notion",
      "Confluence",
      "Asana",
      "Monday.com",
      "ClickUp",
      "Airtable",
    ],
  },
];

export default function IntegrationGrid() {
  const totalCount = integrationCategories.reduce(
    (sum, cat) => sum + cat.integrations.length,
    0
  );

  return (
    <section className="bg-surface/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-subtle px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Integrations
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Connects with your entire stack
          </h2>
          <p className="text-lg text-muted">
            {totalCount}+ native integrations to pull security data from every
            tool your team uses. No custom development required.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {integrationCategories.map((cat) => (
            <div
              key={cat.category}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/20 hover:shadow-md"
            >
              <h3 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-accent">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.integrations.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/30 hover:bg-accent-subtle"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-muted/20 text-[10px] font-bold text-muted">
                      {name.charAt(0)}
                    </span>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center text-sm text-muted">
          Don&apos;t see your tool? We support custom integrations via REST API
          and webhooks.{" "}
          <a href="#contact" className="font-medium text-accent hover:underline">
            Request an integration
          </a>
        </p>
      </div>
    </section>
  );
}
