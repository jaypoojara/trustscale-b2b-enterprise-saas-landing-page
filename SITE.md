# TrustScale — B2B Enterprise SaaS Landing Page

> A professional, trust-focused landing page template for B2B SaaS products targeting enterprise buyers.

## Brand Identity

- **Personality**: Professional, authoritative, trustworthy, modern
- **Color Palette**: "Obsidian Gold" — Rich gold (#D97706) primary with bright gold (#FBBF24) highlights on warm white (#FAFAF9) backgrounds, obsidian black dark sections (#0A0A0A)
- **Fonts**: Space Grotesk (headings) + DM Sans (body text)
- **Design Style**: Luxury, high-end, exclusive with warm gold grid patterns and golden radial glows. Dark text on gold buttons for premium contrast.

## Color System (CSS Variables)

| Variable | Light Mode | Purpose |
|----------|-----------|---------|
| `--accent` | #D97706 (Rich Gold) | Primary brand color |
| `--highlight` | #FBBF24 (Bright Gold) | Special badges, pops |
| `--foreground` | #0A0A0A (Near Black) | Text color |
| `--background` | #FAFAF9 (Warm White) | Page background |
| `--surface` | #F5F5F4 (Stone 100) | Alternate section backgrounds |
| `--dark` | #0A0A0A (Obsidian) | Dark section backgrounds |
| `--border` | #E7E5E4 (Stone 200) | Borders and dividers |

## Pages

- **Homepage** (`/`) — Full landing page with all sections listed below

## Sections (in order)

1. **Navbar** — Sticky navigation with logo, links (Features, Security, Pricing, Case Studies), Sign In + Contact Sales CTA. Mobile hamburger menu.
2. **Hero Section** — "Trusted by 500+ Enterprise Teams" badge, large headline with gradient text, two CTAs (Start Free Trial + Book a Demo), compliance badges (SOC2, GDPR, HIPAA, ISO 27001, CCPA), and stats row (99.99% Uptime, 500+ Enterprises, $2.4B Protected).
3. **Logo Marquee** — Two rows of company logos scrolling in opposite directions. Hover to pause. 32 company names displayed. Faded edges with gradient mask.
4. **Features Section** — Bento grid layout with 7 feature cards: Automated Compliance, Real-Time Threat Detection, Access Management, Data Encryption, Audit Trail, Vendor Risk Management, Incident Response. Each with SVG icon.
5. **ROI Calculator** — Interactive section on dark background. Three sliders (employees, average salary, hours saved per week). Real-time calculation shows annual savings, platform cost, net savings, and ROI percentage. "Get a Custom ROI Report" CTA.
6. **Case Studies** — Three cards: FinanceFlow (3.2x faster audits), MediConnect ($4.2M saved), ScaleOps (47% revenue increase). Each with metrics, description, quote, and author.
7. **Security & Compliance** — 12-card grid covering SOC 2, GDPR, HIPAA, ISO 27001, AES-256 encryption, Zero Trust, Pen Testing, Incident Response, Audit Logging, SSO/MFA, Data Residency, Vendor Management. Bottom CTA banner for custom security reviews.
8. **Integration Grid** — 9 categories (CRM, DevOps, Cloud, Identity, Communication, HR, Finance, Data, Productivity) with 54 named integrations. Hover effects on each.
9. **Pricing Table** — Three tiers (Growth $499/mo, Business $1,299/mo, Enterprise Custom) with annual/monthly toggle (20% annual discount). Full feature comparison matrix below with 14 comparison rows.
10. **Contact Section** — Split layout on dark background. Left: benefits list, trust stats (500+ Companies, 98% Retention, 4.9/5 G2). Right: contact form with name, email, company, company size dropdown, and message. Success state after submission.
11. **Footer** — Multi-column with Product, Solutions, Resources, Company links. Social icons (Twitter, LinkedIn, GitHub). Bottom bar with copyright and legal links.

## Components

| Component | File | Type | Description |
|-----------|------|------|-------------|
| Navbar | `components/Navbar.tsx` | Client | Sticky nav with mobile menu toggle |
| HeroSection | `components/HeroSection.tsx` | Server | Hero with badges, CTAs, stats |
| LogoMarquee | `components/LogoMarquee.tsx` | Server | CSS-animated logo scroll |
| FeaturesSection | `components/FeaturesSection.tsx` | Server | Bento grid of features |
| ROICalculator | `components/ROICalculator.tsx` | Client | Interactive calculator with sliders |
| CaseStudies | `components/CaseStudies.tsx` | Server | Case study cards with metrics |
| SecurityCompliance | `components/SecurityCompliance.tsx` | Server | Security features grid |
| IntegrationGrid | `components/IntegrationGrid.tsx` | Server | Integration ecosystem by category |
| PricingTable | `components/PricingTable.tsx` | Client | Pricing cards + comparison matrix |
| ContactSection | `components/ContactSection.tsx` | Client | Contact form with success state |
| Footer | `components/Footer.tsx` | Server | Multi-column footer |

## Interactive Features

- **ROI Calculator**: Sliders control employee count (10-5,000), average salary ($30K-$200K), and hours saved per week (1-20). Results update in real-time.
- **Pricing Toggle**: Switch between monthly and annual billing. Annual saves 20%.
- **Logo Marquee**: Two rows scroll automatically. Hover pauses both rows.
- **Contact Form**: Full form with validation. Shows success message after submission.
- **Mobile Navigation**: Hamburger menu with slide-down panel.

## How to Customize

- **Change brand colors**: Edit the CSS variables in `app/globals.css` under `:root`
- **Change company name**: Update in `components/Navbar.tsx` and `components/Footer.tsx`
- **Edit pricing**: Modify the `plans` array in `components/PricingTable.tsx`
- **Add/remove features**: Edit the `features` array in `components/FeaturesSection.tsx`
- **Change case studies**: Update the `caseStudies` array in `components/CaseStudies.tsx`
- **Edit integrations**: Modify `integrationCategories` in `components/IntegrationGrid.tsx`
- **Change trust badges**: Edit the badges array in `components/HeroSection.tsx`
- **Adjust ROI formula**: Modify calculations in `components/ROICalculator.tsx`
- **Update footer links**: Edit `footerLinks` in `components/Footer.tsx`

## Recent Changes

- 2026-02-17: Created complete TrustScale B2B Enterprise SaaS landing page template with all 11 sections
- 2026-02-17: Updated color theme to "Obsidian Gold" — rich gold accent, warm white backgrounds, obsidian black dark sections, dark text on gold buttons for premium contrast
