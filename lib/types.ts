export const CATEGORIES = [
  "Sales revenue",
  "Inventory",
  "Salaries",
  "Marketing",
  "Logistics",
  "Other expenses",
  "Owner drawings",
  "Transfers",
  "Loans",
  "Personal spending",
  "Needs review",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ReviewStatus = "needs_review" | "confirmed" | "flagged" | "personal";

export type Treatment = "revenue" | "operating_expense" | "excluded" | "unresolved";

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  status: ReviewStatus;
  possibleDuplicateOf?: string;
  note?: string;
  source: string;
};

export type MonthPoint = {
  id: string;
  short: string;
  label: string;
  revenue: number;
  expenses: number;
  cash: number;
};

export type ExpenseSlice = {
  category: string;
  percent: number;
};

export type BusinessProfile = {
  name: string;
  industry: string;
  size: string;
  currency: "NGN";
  goal: string;
};

export type DemoAccount = {
  name: string;
  email: string;
  onboarded: boolean;
  createdAt: string;
};

export type UploadedFileMeta = {
  id: string;
  name: string;
  size: number;
  typeLabel: string;
  status: "selected" | "demo_ready";
  message: string;
};

export type DeletionRequest = {
  id: string;
  requestedAt: string;
  clearedLocalDemo: boolean;
  outcome: string;
};

export type SetupChoice = "" | "upload" | "sample" | "skip";

export type PlanId = "free" | "business" | "pro";

export type AdvisorFigure = {
  label: string;
  value: string;
};

export type AdvisorReply = {
  id: string;
  question: string;
  directAnswer: string;
  figures: AdvisorFigure[];
  explanation: string;
  risks: string[];
  nextSteps: string[];
  links: { label: string; href: string }[];
};

export type ChatMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; reply: AdvisorReply }
  | { id: string; role: "error"; text: string };

export type ExpertEnquiry = {
  id: string;
  name: string;
  service: string;
  note: string;
  savedAt: string;
};
