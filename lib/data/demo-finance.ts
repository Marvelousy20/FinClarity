import type { ExpenseSlice, MonthPoint, Transaction } from "@/lib/types";

export const SAMPLE_BUSINESS = "Bloom Fashion";
export const SAMPLE_DISCLAIMER =
  "Illustrative Bloom Fashion figures for this demo. They are not live records, a bank balance from a connected account, or an audited statement.";

export const monthlySeries: MonthPoint[] = [
  { id: "2026-06", short: "Jun", label: "June 2026", revenue: 1_820_000, expenses: 1_410_000, cash: 640_000 },
  { id: "2026-07", short: "Jul", label: "July 2026", revenue: 1_960_000, expenses: 1_480_000, cash: 780_000 },
  { id: "2026-08", short: "Aug", label: "August 2026", revenue: 2_110_000, expenses: 1_520_000, cash: 890_000 },
  { id: "2026-09", short: "Sep", label: "September 2026", revenue: 2_040_000, expenses: 1_590_000, cash: 940_000 },
  { id: "2026-10", short: "Oct", label: "October 2026", revenue: 2_280_000, expenses: 1_610_000, cash: 1_010_000 },
  { id: "2026-11", short: "Nov", label: "November 2026", revenue: 2_450_000, expenses: 1_680_000, cash: 1_120_000 },
];

export const NOVEMBER_ID = "2026-11";

export const expenseBreakdown: ExpenseSlice[] = [
  { category: "Inventory", percent: 45 },
  { category: "Salaries", percent: 20 },
  { category: "Marketing", percent: 15 },
  { category: "Logistics", percent: 12 },
  { category: "Other", percent: 8 },
];

export const SAMPLE_NEW_SALARY = 150_000;
export const SAMPLE_LOGISTICS_RISE = 80_000;

export function monthById(id: string) {
  return monthlySeries.find((month) => month.id === id) ?? monthlySeries[monthlySeries.length - 1];
}

export function profitOf(month: MonthPoint) {
  return month.revenue - month.expenses;
}

export function marginOf(month: MonthPoint) {
  if (month.revenue === 0) return 0;
  return profitOf(month) / month.revenue;
}

export function expenseAmount(percent: number, expenses = 1_680_000) {
  return Math.round((percent / 100) * expenses);
}

export const outstandingInvoices = [
  { id: "inv-adaeze", party: "Adaeze Collective", amount: 180_000, due: "12 Nov 2026", state: "Open" },
  { id: "inv-northline", party: "Northline Retail", amount: 95_000, due: "20 Nov 2026", state: "Open" },
];

export const recurringCosts = [
  { id: "rec-rent", name: "Shop rent", amount: 120_000, cadence: "Monthly" },
  { id: "rec-salaries", name: "Staff salaries", amount: 336_000, cadence: "Monthly" },
  { id: "rec-delivery", name: "Delivery retainer", amount: 45_000, cadence: "Monthly" },
];

export const sampleDocuments = [
  {
    id: "doc-statement",
    name: "GTBank statement — November 2026.pdf",
    kind: "Bank statement",
    detail: "142 transactions in the sample extract",
  },
  {
    id: "doc-sales",
    name: "November sales.xlsx",
    kind: "Sales spreadsheet",
    detail: "8 items to review",
  },
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx-rent",
    date: "2026-11-01",
    description: "Shop rent",
    amount: -120_000,
    category: "Other expenses",
    status: "confirmed",
    source: "Sample statement",
    note: "Recurring operating cost.",
  },
  {
    id: "tx-owner-in",
    date: "2026-11-02",
    description: "Owner capital contribution",
    amount: 100_000,
    category: "Transfers",
    status: "needs_review",
    source: "Sample statement",
    note: "Money the owner puts into the business is not sales revenue.",
  },
  {
    id: "tx-meta-1",
    date: "2026-11-03",
    description: "Meta Ads",
    amount: -85_000,
    category: "Marketing",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-meta-2",
    date: "2026-11-04",
    description: "Meta Ads",
    amount: -85_000,
    category: "Marketing",
    status: "needs_review",
    possibleDuplicateOf: "tx-meta-1",
    source: "Sample statement",
    note: "Same description and amount on the next day. Confirm whether this is a second charge.",
  },
  {
    id: "tx-dhl",
    date: "2026-11-06",
    description: "DHL Express",
    amount: -45_000,
    category: "Logistics",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-customer",
    date: "2026-11-07",
    description: "Customer payment",
    amount: 120_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-staff",
    date: "2026-11-08",
    description: "Staff payment",
    amount: -150_000,
    category: "Salaries",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-supplier",
    date: "2026-11-10",
    description: "Supplier transfer",
    amount: -320_000,
    category: "Inventory",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-fabric",
    date: "2026-11-11",
    description: "Fabric supplier — Ankara",
    amount: -210_000,
    category: "Inventory",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "tx-owner",
    date: "2026-11-12",
    description: "Owner withdrawal",
    amount: -50_000,
    category: "Owner drawings",
    status: "needs_review",
    source: "Sample statement",
    note: "Owner drawings are not an operating expense and stay out of estimated profit.",
  },
  {
    id: "tx-loan",
    date: "2026-11-14",
    description: "Credit facility drawdown",
    amount: 400_000,
    category: "Loans",
    status: "needs_review",
    source: "Sample statement",
    note: "A loan deposit increases cash. It is not sales revenue.",
  },
  {
    id: "tx-transfer",
    date: "2026-11-15",
    description: "Transfer to savings account",
    amount: -200_000,
    category: "Transfers",
    status: "needs_review",
    source: "Sample statement",
    note: "Moving money between accounts the business owns is not an expense.",
  },
  {
    id: "tx-personal",
    date: "2026-11-18",
    description: "Grocery till — personal",
    amount: -18_500,
    category: "Personal spending",
    status: "personal",
    source: "Sample statement",
    note: "Marked personal so it stays out of operating expenses.",
  },
  {
    id: "tx-unclear",
    date: "2026-11-19",
    description: "POS settlement 4412",
    amount: 64_000,
    category: "Needs review",
    status: "needs_review",
    source: "Sample statement",
    note: "The description does not show whether this is a sale or a transfer.",
  },
  {
    id: "tx-instagram",
    date: "2026-11-21",
    description: "Instagram boost",
    amount: -36_000,
    category: "Marketing",
    status: "needs_review",
    source: "Sample statement",
  },
  {
    id: "ss-1",
    date: "2026-11-05",
    description: "Ankara set — walk-in",
    amount: 45_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-2",
    date: "2026-11-06",
    description: "Wholesale order — Adaeze",
    amount: 180_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-3",
    date: "2026-11-09",
    description: "Online order 1044",
    amount: 28_500,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-4",
    date: "2026-11-13",
    description: "Online order 1048",
    amount: 36_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-5",
    date: "2026-11-16",
    description: "Northline Retail invoice",
    amount: 95_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-6",
    date: "2026-11-17",
    description: "Custom agbada",
    amount: 72_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-7",
    date: "2026-11-22",
    description: "Accessories till",
    amount: 14_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
  },
  {
    id: "ss-8",
    date: "2026-11-24",
    description: "Refund — order 998",
    amount: -12_000,
    category: "Sales revenue",
    status: "needs_review",
    source: "Sales spreadsheet",
    note: "A refund reduces sales. It is not an operating expense.",
  },
];

export const insights = [
  {
    id: "ads",
    title: "Review advertising efficiency",
    body: "Marketing is 15% of November sample operating expenses, about ₦252,000. Compare that spend with the sales it can be tied to before increasing it.",
    href: "/dashboard/import?category=Marketing",
    source: "November expense mix",
  },
  {
    id: "reserve",
    title: "Build a cash reserve",
    body: "Sample cash of ₦1,120,000 covers under one month of sample operating expenses (₦1,680,000). Cash on hand is not the same thing as profit.",
    href: "/dashboard",
    source: "November cash balance and operating expenses",
  },
  {
    id: "logistics",
    title: "Check the logistics increase",
    body: "The sample scenario shows logistics higher by ₦80,000. Open those lines and confirm they are deliveries, not transfers between accounts.",
    href: "/dashboard/import?category=Logistics",
    source: "Sample scenario note, not a live bank feed",
  },
];
