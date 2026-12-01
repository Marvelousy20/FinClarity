export type NavChild = {
  label: string;
  href: string;
  description: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

/**
 * Brand, navigation and section switches.
 * Colors, type and motion: app/globals.css
 * Long-form marketing copy: lib/data/marketing.ts
 * Sample business figures: lib/data/demo-finance.ts
 */
export const siteConfig = {
  brand: {
    name: "monivvia",
    wordmark: "monivvia",
    mark: "",
    tagline: "Know your numbers. Grow your business.",
    description:
      "monivvia is an AI financial analyst for business owners. Upload the records you already have. It shows where the money goes, which costs look heavy, what the risks are, and how profit could improve.",
    statement:
      "A virtual financial analyst for business owners. Upload existing records. monivvia explains where the money goes, what looks risky, and how profit could improve. It does not move money.",
  },
  navbar: {
    transparent: true,
    sticky: true,
    blurOnScroll: true,
  },
  effects: {
    noise: true,
    grid: true,
    glow: true,
  },
  sections: {
    hero: true,
    problem: true,
    howItWorks: true,
    features: true,
    showcase: true,
    technical: true,
    industries: true,
    pricing: true,
    trust: true,
    faq: true,
    cta: true,
  },
  /**
   * Real customer logos only. Empty on purpose: none were supplied.
   * LogoCloud renders nothing until this list has entries.
   */
  logoCloud: [] as { name: string }[],
  /**
   * Genuine testimonials only. Empty on purpose.
   */
  testimonials: [] as { quote: string; name: string; role: string }[],
  primaryCta: { label: "Start free analysis", href: "/signup" },
  secondaryCta: { label: "See how it works", href: "/#how-it-works" },
  signIn: { label: "Sign in", href: "/login" },
  contact: { email: "hello@monivvia.com", href: "mailto:hello@monivvia.com" },
  navigation: [
    {
      label: "Product",
      href: "/#how-it-works",
      children: [
        {
          label: "How it works",
          href: "/#how-it-works",
          description: "Upload records. Get answers.",
        },
        {
          label: "Features",
          href: "/#features",
          description: "Findings, risks, and decisions",
        },
        {
          label: "Industries",
          href: "/#industries",
          description: "Retail, food, services, commerce, beauty",
        },
      ],
    },
    { label: "Pricing", href: "/pricing" },
    {
      label: "Company",
      href: "/about",
      children: [
        {
          label: "About",
          href: "/about",
          description: "A virtual financial analyst for owners",
        },
        {
          label: "FAQ",
          href: "/faq",
          description: "Records, privacy, accuracy, money",
        },
        {
          label: "Contact",
          href: "/contact",
          description: "hello@monivvia.com",
        },
      ],
    },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footer: {
    columns: [
      {
        title: "Product",
        links: [
          { label: "How it works", href: "/#how-it-works" },
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/pricing" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
          { label: "Privacy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Sign in", href: "/login" },
          { label: "Create account", href: "/signup" },
          { label: "Dashboard", href: "/dashboard" },
        ],
      },
    ],
  },
  hero: {
    eyebrow: "01  /  Virtual financial analyst",
    title: "Know your numbers. Grow your business.",
    description:
      "Upload the bank statements, receipts, invoices and spreadsheets you already have. monivvia reads them, finds where the money goes, flags heavy costs and risks, and explains how profit could improve — in plain language, without an accounting background.",
  },
};

export const appNavigation = [
  { label: "Briefing", href: "/dashboard" },
  { label: "Upload", href: "/dashboard/import" },
  { label: "Analyst", href: "/dashboard/advisor" },
  { label: "Decisions", href: "/dashboard/simulator" },
  { label: "Reports", href: "/dashboard/reports" },
  { label: "Experts", href: "/dashboard/experts" },
  { label: "Settings", href: "/dashboard/settings" },
];
