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
    name: "FinClarity AI",
    wordmark: "FinClarity",
    mark: "AI",
    tagline: "Know your numbers. Grow your business.",
    description:
      "FinClarity helps business owners turn financial records into clear answers about profit, expenses and cash, without accounting expertise.",
    statement:
      "Read-only financial intelligence for business owners. FinClarity analyses records. It does not move, hold, lend or invest money.",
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
  navigation: [
    {
      label: "Product",
      href: "/#how-it-works",
      children: [
        {
          label: "How it works",
          href: "/#how-it-works",
          description: "From a file to a decision",
        },
        {
          label: "Features",
          href: "/#features",
          description: "Dashboard, review, advisor, reports",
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
          description: "What FinClarity is, and what it refuses to do",
        },
        {
          label: "FAQ",
          href: "/faq",
          description: "Records, privacy, accuracy, money",
        },
      ],
    },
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
    eyebrow: "01  /  Financial intelligence",
    title: "Understand your money. Build a better business.",
    description:
      "FinClarity turns statements, receipts, invoices and spreadsheets into plain answers about profit, expenses and cash. You do not need to be an accountant. The product reads records. It does not move money.",
  },
};

export const appNavigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Import records", href: "/dashboard/import" },
  { label: "AI advisor", href: "/dashboard/advisor" },
  { label: "Decision simulator", href: "/dashboard/simulator" },
  { label: "Reports", href: "/dashboard/reports" },
  { label: "Experts", href: "/dashboard/experts" },
  { label: "Settings", href: "/dashboard/settings" },
];
