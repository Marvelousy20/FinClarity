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
    title: "Hand over the files you already keep",
    body: "Bank statements, receipts, invoices and spreadsheets. You upload them. Nothing is typed in line by line, and nothing is pulled from a bank.",
  },
  {
    index: "02",
    title: "The analyst reads them",
    body: "It sorts where money went, which costs grew, and which movements are loans, transfers or owner drawings rather than the business itself.",
  },
  {
    index: "03",
    title: "You get the risks in plain language",
    body: "Heavy costs, thin cash, and a profit figure that is still an estimate. You only step in when a line is uncertain.",
  },
  {
    index: "04",
    title: "You decide what to do next",
    body: "Ask a question, test a hire or a spend, and read a short briefing on how the month could be more profitable.",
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
    title: "A virtual financial analyst",
    body: "Ask where the money went, which costs look heavy, what could hurt next month, and how profit could improve. The answer stays in plain language and cites the figures it used.",
    href: "/dashboard/advisor",
    label: "Analyst",
    action: "Ask a question",
  },
  {
    title: "Upload what you already have",
    body: "Statements, receipts, invoices and spreadsheets. The analyst works from those files. You confirm a line only when the reading is uncertain.",
    href: "/dashboard/import",
    label: "Upload",
    action: "Upload records",
  },
  {
    title: "Where the money goes",
    body: "Inventory, salaries, marketing, logistics and the rest, with the share of operating costs each one takes.",
    href: "/dashboard",
    label: "Briefing",
    action: "Open the briefing",
  },
  {
    title: "Heavy costs, called out",
    body: "A cost that grew, or that takes a large share of the month, is flagged for a look. A flag is a question, not an order to cut.",
    href: "/dashboard",
    label: "Risks",
    action: "See the findings",
  },
  {
    title: "Decisions, before you spend",
    body: "Test a hire, more advertising or a change in sales. Projected profit updates from the sample, and it is labelled as a scenario.",
    href: "/dashboard/simulator",
    label: "Decisions",
    action: "Test a decision",
  },
  {
    title: "A briefing you can act on",
    body: "A short monthly read on profit, cash, costs and what to watch. Sample pages can be exported as CSV.",
    href: "/dashboard/reports",
    label: "Reports",
    action: "Read the briefing",
  },
  {
    title: "Industry-specific context",
    body: "The questions change for a restaurant, a clothing shop, a salon, an agency or a store that ships.",
    href: "/#industries",
    label: "Context",
    action: "See the industries",
  },
  {
    title: "A person, when you want one",
    body: "Proposed services and prices for a human review. Introductions are not live yet.",
    href: "/dashboard/experts",
    label: "Experts",
    action: "See proposed help",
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
      { name: "First briefing", live: true },
      { name: "A few analyst questions", live: true },
      { name: "Short monthly briefing", live: true },
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 7_500,
    audience: "Owners who want a monthly read on the business",
    features: [
      { name: "Higher upload limits", live: true },
      { name: "Analyst", live: true },
      { name: "Where the money goes", live: true },
      { name: "Monthly briefing", live: true },
      { name: "Alerts", live: false },
      { name: "Forecasting", live: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 20_000,
    audience: "Owners planning a hire, a second site, or a quieter season",
    features: [
      { name: "Everything in Business", live: true },
      { name: "Decision simulator", live: true },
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
      "FinClarity is an AI financial analyst for business owners. You upload the records you already have. It explains where money is going, which costs look heavy, what the risks are, and how profitability could improve. It does not move money, and it is not a place to type a ledger.",
  },
  {
    question: "Do I have to enter transactions or balance the books?",
    answer:
      "No. You upload statements, receipts, invoices and spreadsheets the business already produces. FinClarity does the reading. You only confirm a line when the analyst is unsure, so a loan is not treated as a sale.",
  },
  {
    question: "Who is it for?",
    answer:
      "Owners of retail, food, service, e-commerce and beauty businesses, and growing companies that do not have a full-time financial analyst. The product is built for Nigeria first.",
  },
  {
    question: "Do I need accounting knowledge?",
    answer:
      "No. Questions and answers stay in plain language. You confirm anything the analyst is unsure about. Figures from incomplete records are estimates, not audited statements.",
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
      "A free plan at ₦0 is proposed, with limited uploads, a first briefing, a few analyst questions and a short monthly note. The prices are a hypothesis. This demo does not take payment.",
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

export const analystBriefs = [
  {
    id: "where",
    question: "Where is my money going?",
    answer:
      "Inventory takes 45% of operating costs. Marketing is next, at 15%. Those two are the places to look before a general cost cut.",
    evidence: "November sample expenses ₦1.68m",
  },
  {
    id: "waste",
    question: "Which costs look heavy?",
    answer:
      "Marketing is ₦252,000 this month. The analyst flags it so you can check it against the sales it can be tied to. A flag is a question, not an instruction to cut.",
    evidence: "15% of operating expenses",
  },
  {
    id: "risk",
    question: "What is the risk right now?",
    answer:
      "Estimated profit is ₦770,000, and cash covers under one month of operating costs. A profitable month can still be a thin cash month.",
    evidence: "Cash ₦1.12m against expenses ₦1.68m",
  },
  {
    id: "profit",
    question: "How do I improve profit?",
    answer:
      "Keep the costs that create sales. Question advertising and logistics first. A hire at ₦150,000 would leave an estimated ₦620,000 if nothing else changed.",
    evidence: "Margin 31.4%, still an estimate",
  },
  {
    id: "hire",
    question: "Can I afford another employee?",
    answer:
      "On this sample, only if you accept a lower estimated profit and a thinner cash reserve. The salary is not the full cost of a hire.",
    evidence: "₦770,000 − ₦150,000 = ₦620,000",
  },
];

export const pipeline = [
  "Files you already have",
  "The analyst reads them",
  "Uncertain lines set aside",
  "Totals from the records",
  "Where the money went",
  "Risks and what to do",
  "A briefing you can use",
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
    name: "A second read of the records",
    price: 25_000,
    summary: "A person checks the lines the analyst was unsure about, so the briefing rests on cleaner source files.",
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
    description: "The analyst's short read of Bloom Fashion for November 2026: profit, cash, heavy costs, and what to watch.",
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
