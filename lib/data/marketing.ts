import type { PlanId } from "@/lib/types";

export const industries = [
  "Retail",
  "Food and hospitality",
  "Services",
  "E-commerce",
  "Beauty",
  "Other",
] as const;

export const businessSizes = [
  "1–5 employees",
  "6–20 employees",
  "21–50 employees",
  "50+ employees",
] as const;

export const businessGoals = [
  "Increase profitability",
  "Reduce expenses",
  "Improve cash flow",
  "Prepare for expansion",
] as const;

export const howItWorks = [
  {
    index: "01",
    title: "Upload records",
    body: "Bank statements, receipts, invoices and spreadsheets. You bring the files. Nothing is pulled from a bank.",
  },
  {
    index: "02",
    title: "Review transactions",
    body: "Lines are extracted and given a suggested category. Duplicates are flagged. Uncertain items wait until you confirm them.",
  },
  {
    index: "03",
    title: "Understand the numbers",
    body: "A calculation engine totals revenue, operating expenses, estimated profit and cash separately. The model does not do the arithmetic.",
  },
  {
    index: "04",
    title: "Make better decisions",
    body: "Plain-language explanations, risks and next steps sit next to the figures they came from.",
  },
];

export const problems = [
  {
    question: "Is the business actually profitable?",
    detail: "Cash in the account can include loans, transfers and owner money. Profit is what remains after operating costs.",
  },
  {
    question: "Where is the money going?",
    detail: "Inventory, salaries, marketing, logistics and everything else, kept apart from drawings and transfers.",
  },
  {
    question: "Which costs are increasing?",
    detail: "A category that grew is a place to look, not an automatic cut.",
  },
  {
    question: "Can I afford to hire?",
    detail: "A new salary comes off estimated profit, and it also has to fit the cash you keep in reserve.",
  },
  {
    question: "How much cash should stay in reserve?",
    detail: "Reserve is a buffer against a quieter month. It is not the same number as profit.",
  },
  {
    question: "What changed since last month?",
    detail: "Revenue, expenses and profit side by side, with the lines underneath if you want to check the claim.",
  },
];

export const features = [
  {
    title: "Financial dashboard",
    body: "Revenue, expenses, estimated profit, cash and margin on one page, with the differences named.",
    href: "/dashboard",
    label: "Overview",
  },
  {
    title: "Smart document import",
    body: "Bring statements, receipts, invoices and spreadsheets, then correct anything the suggestion got wrong.",
    href: "/dashboard/import",
    label: "Records",
  },
  {
    title: "AI financial advisor",
    body: "Ask a practical question and get an answer tied to the sample figures, including what the estimate leaves out.",
    href: "/dashboard/advisor",
    label: "Advisor",
  },
  {
    title: "Expense analysis",
    body: "See the mix of operating costs and open the transactions behind a category.",
    href: "/dashboard/import",
    label: "Costs",
  },
  {
    title: "Business decision simulator",
    body: "Test a hire, more advertising or a change in sales and watch projected profit update from a fixed formula.",
    href: "/dashboard/simulator",
    label: "Simulator",
  },
  {
    title: "Financial reports",
    body: "Read a sample profit and loss, cash note, expense analysis and monthly review. Export the sample as CSV.",
    href: "/dashboard/reports",
    label: "Reports",
  },
  {
    title: "Industry-specific context",
    body: "The questions change for a restaurant, a clothing shop, a salon, an agency or a store that ships.",
    href: "/#industries",
    label: "Context",
  },
  {
    title: "Human financial experts",
    body: "When you want a person, the proposed services and prices are listed. Introductions are not live yet.",
    href: "/dashboard/experts",
    label: "Experts",
  },
];

export const industryCases = [
  {
    title: "Retail",
    audience: "Clothing stores, supermarkets, online vendors",
    body: "Inventory turnover and the margin on a product, separate from money taken out by the owner.",
    span: "md:col-span-4",
  },
  {
    title: "Food",
    audience: "Restaurants, bakeries, caterers",
    body: "Food cost, waste and delivery fees, so a busy week is not mistaken for a profitable one.",
    span: "md:col-span-2",
  },
  {
    title: "Services",
    audience: "Freelancers, agencies, consultants",
    body: "Which clients pay for the team, and how uneven income shows up in cash.",
    span: "md:col-span-2",
  },
  {
    title: "E-commerce",
    audience: "Online stores and distributors",
    body: "Advertising, shipping and refunds, read against the sales they belong to.",
    span: "md:col-span-2",
  },
  {
    title: "Beauty",
    audience: "Salons, barbershops, skincare brands",
    body: "Revenue per appointment and the consumables that disappear into a service.",
    span: "md:col-span-2",
  },
  {
    title: "Growing companies",
    audience: "No full-time financial analyst yet",
    body: "A clear monthly picture before a hire, a second location or a quieter season.",
    span: "md:col-span-4",
  },
];

export type PlanFeature = {
  name: string;
  live: boolean;
};

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  audience: string;
  features: PlanFeature[];
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    audience: "A first look at one business",
    features: [
      { name: "Limited uploads", live: true },
      { name: "Basic dashboard", live: true },
      { name: "Limited AI questions", live: true },
      { name: "Basic monthly summary", live: true },
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 7_500,
    audience: "Owners running the books every month",
    features: [
      { name: "Higher upload limits", live: true },
      { name: "AI advisor", live: true },
      { name: "Expense analysis", live: true },
      { name: "Monthly reports", live: true },
      { name: "Alerts", live: false },
      { name: "Forecasting", live: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 20_000,
    audience: "Teams that share the books with an accountant",
    features: [
      { name: "Everything in Business", live: true },
      { name: "Advanced simulator", live: true },
      { name: "Multiple accounts", live: false },
      { name: "Team and accountant access", live: false },
      { name: "Advanced reports", live: false },
      { name: "Priority support", live: false },
    ],
  },
];

export const pricingNote =
  "These prices are a hypothesis to test with customers. They are not a published rate card, and this demo does not collect payment. Plan limits are not enforced here.";

export const trustPoints = [
  {
    title: "Sign-in, when it is connected",
    body: "A live account would use an identity provider. This demo keeps a session in the browser and does not claim to authenticate you.",
  },
  {
    title: "Documents stay protected",
    body: "The intended design encrypts stored files and keeps one customer records apart from another. This demo does not upload files to storage.",
  },
  {
    title: "You decide what is shared",
    body: "Access to records, including a future expert review, would require your permission. Nothing here is sent to another person.",
  },
  {
    title: "A record of access, and a way to delete",
    body: "The product is designed to keep access logs and to honour a deletion request. This demo can note a request locally. It cannot delete a server copy, because there is no server copy.",
  },
];

export const faq = [
  {
    question: "What is FinClarity AI?",
    answer:
      "FinClarity is a read-only financial intelligence product for small businesses. It turns statements, receipts, invoices and spreadsheets into structured records, plain-language explanations, reports and practical recommendations. It does not move money.",
  },
  {
    question: "Who is it for?",
    answer:
      "Owners of retail, food, service, e-commerce and beauty businesses, and growing companies that do not have a full-time financial analyst. The product is built for Nigeria first.",
  },
  {
    question: "Do I need accounting knowledge?",
    answer:
      "No. The labels stay in plain language. You still confirm anything the product is unsure about. Figures from incomplete records are estimates, not audited statements.",
  },
  {
    question: "What documents can I upload?",
    answer:
      "Bank statements in PDF, CSV or Excel; receipts in JPG, PNG or PDF; and sales records or invoices in Excel, CSV or PDF. In this demo the file stays in the browser. It is not extracted by a document service.",
  },
  {
    question: "Does FinClarity connect to my bank?",
    answer:
      "No. You upload records yourself. A connection to a bank is not available, and it is not part of this version.",
  },
  {
    question: "Does FinClarity move or hold my money?",
    answer:
      "No. It cannot transfer, hold, lend, invest or place a trade. It only reads the records you provide.",
  },
  {
    question: "How accurate are the insights?",
    answer:
      "Totals come from the calculation engine, not from a language model. The explanation describes those totals. Accuracy depends on complete records and on the categories you confirm. Incomplete figures are labelled as estimates.",
  },
  {
    question: "Can I correct a transaction category?",
    answer:
      "Yes. You can confirm a suggestion, change it, mark a line as personal or flag it for later. Uncertain lines stay in Needs review. A deposit is not treated as sales, and a withdrawal is not treated as an expense, until a category says so.",
  },
  {
    question: "Is a bank balance the same as profit?",
    answer:
      "No. Cash can include loans, transfers and owner contributions. Estimated profit is revenue minus operating expenses. Drawings, transfers, loans and personal spending stay outside that profit figure.",
  },
  {
    question: "Is my financial information private?",
    answer:
      "Privacy is a product priority. The intended design uses authenticated access, encryption, separate customer records, consent, access logs and deletion controls. This demo has none of those server controls. It keeps a sample session in this browser only. No certification or regulatory approval is claimed.",
  },
  {
    question: "Can I download reports?",
    answer:
      "Sample reports can be downloaded as CSV or printed from the browser. A server-generated PDF or Excel workbook is not connected.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "A free plan at ₦0 is proposed, with limited uploads, a basic dashboard, limited questions and a basic monthly summary. The prices are a hypothesis. This demo does not take payment.",
  },
];

export const classificationExamples = [
  {
    id: "sale",
    description: "Customer payment",
    amount: 120_000,
    category: "Sales revenue",
    result: "Included in revenue",
    why: "A customer paid for goods. That is sales, so it counts toward revenue and toward estimated profit.",
  },
  {
    id: "loan",
    description: "Credit facility drawdown",
    amount: 400_000,
    category: "Loans",
    result: "Cash only — not revenue",
    why: "The bank balance goes up, but the business did not make a sale. Treating this as revenue would overstate profit.",
  },
  {
    id: "stock",
    description: "Supplier transfer",
    amount: -320_000,
    category: "Inventory",
    result: "Operating expense",
    why: "Stock bought for resale is a cost of running the shop. It reduces estimated profit.",
  },
  {
    id: "draw",
    description: "Owner withdrawal",
    amount: -50_000,
    category: "Owner drawings",
    result: "Excluded from profit",
    why: "The owner took money out. That is not a cost of making the sale, so it is not an operating expense.",
  },
  {
    id: "move",
    description: "Transfer to savings",
    amount: -200_000,
    category: "Transfers",
    result: "Excluded from profit",
    why: "The money moved between accounts the business owns. Nothing was spent on the operation.",
  },
];

export const pipeline = [
  "Customer documents",
  "Document extraction",
  "Classification and checks",
  "Structured records",
  "Calculation engine",
  "Explanations and risks",
  "Dashboard and reports",
];

export const expertServices = [
  {
    id: "health",
    name: "Financial health review",
    price: 15_000,
    summary: "A person walks through the organised records and points out what deserves a closer look.",
  },
  {
    id: "books",
    name: "Bookkeeping assistance",
    price: 25_000,
    summary: "Help tidying categories, duplicates and the monthly record so the totals rest on cleaner lines.",
  },
  {
    id: "plan",
    name: "Business financial planning",
    price: 35_000,
    summary: "A working session on profit, cash reserve and a decision such as a hire or a second location.",
  },
];

export const reports = [
  {
    slug: "profit-and-loss",
    name: "Profit and loss statement",
    description: "Revenue, operating expenses and estimated profit for the November sample.",
    period: "November 2026",
    generated: "Sample prepared in this demo",
  },
  {
    slug: "cash-flow",
    name: "Cash flow statement",
    description: "What this sample can and cannot say about how cash moved.",
    period: "November 2026",
    generated: "Sample prepared in this demo",
  },
  {
    slug: "expense-analysis",
    name: "Expense analysis",
    description: "The November operating-cost mix, with amounts that add back to total expenses.",
    period: "November 2026",
    generated: "Sample prepared in this demo",
  },
  {
    slug: "monthly-review",
    name: "Monthly business review",
    description: "A short review of Bloom Fashion for November 2026.",
    period: "November 2026",
    generated: "Sample prepared in this demo",
  },
  {
    slug: "financial-forecast",
    name: "Financial forecast",
    description: "A pointer to the scenario tool. A forecast model is not connected.",
    period: "November 2026 sample",
    generated: "Not generated — scenario tool only",
  },
];
