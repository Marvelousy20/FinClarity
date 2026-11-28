import { expenseAmount, marginOf, monthById, profitOf, SAMPLE_LOGISTICS_RISE, SAMPLE_NEW_SALARY } from "@/lib/data/demo-finance";
import { formatCompact, formatMoney, formatPercent } from "@/lib/finance/money";
import type { AdvisorReply } from "@/lib/types";

/**
 * Replace this module with a server route that calls the model provider.
 * Do not call Amazon Bedrock, or any other model API, from the browser.
 * Arithmetic stays in the calculation helpers. The model may explain a result.
 * It must not be asked to compute the totals.
 */
export interface AdvisorService {
  ask(question: string): Promise<AdvisorReply>;
}

const november = monthById("2026-11");
const marketingNaira = expenseAmount(15, november.expenses);

function reply(question: string, partial: Omit<AdvisorReply, "id" | "question">): AdvisorReply {
  return {
    id: `demo-${question.slice(0, 24)}`,
    question,
    ...partial,
  };
}

export function answerFromSample(question: string): AdvisorReply {
  const q = question.toLowerCase();

  if (q.includes("employee") || q.includes("hire") || q.includes("afford") || q.includes("salary")) {
    const projected = profitOf(november) - SAMPLE_NEW_SALARY;
    return reply(question, {
      directAnswer: `On the November sample, estimated profit would fall from ${formatMoney(profitOf(november))} to ${formatMoney(projected)} if a new salary of ${formatMoney(SAMPLE_NEW_SALARY)} were added and nothing else changed.`,
      figures: [
        { label: "Current estimated profit", value: formatMoney(profitOf(november)) },
        { label: "Additional monthly salary", value: formatMoney(-SAMPLE_NEW_SALARY) },
        { label: "Projected profit", value: formatMoney(projected) },
        { label: "Sample cash balance", value: formatMoney(november.cash) },
      ],
      explanation:
        "The calculation subtracts the new salary from estimated profit. It does not add employment taxes, pension, tools or a recruiter. Cash of ₦1,120,000 is less than one month of current sample operating expenses, so the salary also has to be paid from a thin reserve.",
      risks: [
        "Employment costs beyond the salary are missing from the sample.",
        "Profit is an estimate. Unconfirmed categories can move it.",
        "A profit that remains positive can still leave too little cash.",
      ],
      nextSteps: [
        "Confirm salary, tax and benefit costs before treating ₦150,000 as the full cost.",
        "Decide what cash reserve you want to keep, separate from profit.",
        "Open the simulator if you also expect sales to change.",
      ],
      links: [
        { label: "Review salary lines", href: "/dashboard/import?category=Salaries" },
        { label: "Open the simulator", href: "/dashboard/simulator" },
      ],
    });
  }

  if (q.includes("profit") && (q.includes("decrease") || q.includes("down") || q.includes("drop") || q.includes("why"))) {
    const august = monthById("2026-08");
    const september = monthById("2026-09");
    const october = monthById("2026-10");
    return reply(question, {
      directAnswer: `In the sample series, estimated profit fell from ${formatMoney(profitOf(august))} in August to ${formatMoney(profitOf(september))} in September, then recovered. November (${formatMoney(profitOf(november))}) is higher than October (${formatMoney(profitOf(october))}).`,
      figures: [
        { label: "August estimated profit", value: formatMoney(profitOf(august)) },
        { label: "September estimated profit", value: formatMoney(profitOf(september)) },
        { label: "October estimated profit", value: formatMoney(profitOf(october)) },
        { label: "November estimated profit", value: formatMoney(profitOf(november)) },
      ],
      explanation:
        "The September drop in the sample is lower revenue and higher expenses together. November did not continue that drop. This describes the illustrative series only. It is not a diagnosis of a live shop.",
      risks: [
        "The monthly series is illustrative and is not connected to a bank.",
        "Category corrections would change the profit figure.",
      ],
      nextSteps: [
        "Compare the selected month on the dashboard.",
        "Confirm the November lines still marked Needs review.",
      ],
      links: [
        { label: "Open the dashboard", href: "/dashboard" },
        { label: "Review unconfirmed lines", href: "/dashboard/import?status=needs_review" },
      ],
    });
  }

  if (q.includes("reduc") || q.includes("expense") || q.includes("cost") || q.includes("cut")) {
    return reply(question, {
      directAnswer: `The clearest place to inspect is marketing, at 15% of November operating expenses (${formatMoney(marketingNaira)}). Logistics is also called out in the sample as ${formatMoney(SAMPLE_LOGISTICS_RISE)} higher. Neither figure is an instruction to cut.`,
      figures: [
        { label: "November operating expenses", value: formatMoney(november.expenses) },
        { label: "Marketing at 15%", value: formatMoney(marketingNaira) },
        { label: "Sample logistics increase", value: formatMoney(SAMPLE_LOGISTICS_RISE) },
      ],
      explanation:
        "A useful reduction is one that does not remove the sales it was paying for. Advertising has to be read against the orders it can be tied to. Logistics has to be confirmed as delivery cost rather than a transfer.",
      risks: [
        "Cutting a cost that generates sales can reduce profit.",
        "The logistics increase is a sample scenario note, not a computed variance from a full ledger.",
      ],
      nextSteps: [
        "Open the marketing lines and separate acquisition cost from brand spend.",
        "Confirm the DHL line and any similar logistics charges.",
      ],
      links: [
        { label: "Marketing lines", href: "/dashboard/import?category=Marketing" },
        { label: "Logistics lines", href: "/dashboard/import?category=Logistics" },
      ],
    });
  }

  if (q.includes("perform") || q.includes("how is") || q.includes("health")) {
    return reply(question, {
      directAnswer: `For the November sample, Bloom Fashion shows revenue of ${formatMoney(november.revenue)}, operating expenses of ${formatMoney(november.expenses)}, estimated profit of ${formatMoney(profitOf(november))} and a margin of ${formatPercent(marginOf(november))}. Cash is ${formatMoney(november.cash)}.`,
      figures: [
        { label: "Revenue", value: formatMoney(november.revenue) },
        { label: "Operating expenses", value: formatMoney(november.expenses) },
        { label: "Estimated net profit", value: formatMoney(profitOf(november)) },
        { label: "Cash balance", value: formatMoney(november.cash) },
        { label: "Estimated margin", value: formatPercent(marginOf(november)) },
      ],
      explanation:
        "The margin says the sample kept about 31 kobo of estimated profit per naira of revenue. The cash balance does not say the same thing: it is lower than one month of operating expenses, and it can include loans and transfers that are not profit.",
      risks: [
        "Liabilities and missing costs are not in this sample.",
        "Unconfirmed categories can move both profit and the margin.",
      ],
      nextSteps: [
        "Treat 31.4% as an estimate until the review queue is confirmed.",
        "Decide a cash reserve separately from the profit figure.",
      ],
      links: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "November review", href: "/dashboard/reports/monthly-review" },
      ],
    });
  }

  if (q.includes("attention") || q.includes("this month") || q.includes("watch") || q.includes("focus")) {
    return reply(question, {
      directAnswer:
        "Three things in the November sample deserve a look: advertising efficiency, the cash reserve, and lines that are still unconfirmed — especially loans, transfers and owner drawings.",
      figures: [
        { label: "Marketing share of expenses", value: "15%" },
        { label: "Marketing amount", value: formatMoney(marketingNaira) },
        { label: "Cash versus monthly expenses", value: `${formatCompact(november.cash)} cash / ${formatCompact(november.expenses)} expenses` },
        { label: "Estimated margin", value: formatPercent(marginOf(november)) },
      ],
      explanation:
        "Marketing is large enough to question. Cash covers under a month of sample operating costs. The margin looks comfortable only if the categories are right and if missing costs are not hiding underneath.",
      risks: [
        "A comfortable margin can sit next to a thin cash balance.",
        "Drawings and loans will distort the story if they are filed as sales or expenses.",
      ],
      nextSteps: [
        "Clear the Needs review queue before trusting the margin.",
        "Read the cash figure separately from estimated profit.",
      ],
      links: [
        { label: "Needs review", href: "/dashboard/import?status=needs_review" },
        { label: "Owner drawings", href: "/dashboard/import?category=Owner%20drawings" },
      ],
    });
  }

  if (q.includes("tax")) {
    return reply(question, {
      directAnswer:
        "The sample records do not include a tax calculation. There is not enough information here to estimate tax.",
      figures: [],
      explanation:
        "Tax depends on rules, allowable costs and records that this sample does not contain. Inventing a tax figure would not be an analysis.",
      risks: ["A profit estimate is not taxable profit."],
      nextSteps: ["Add tax records before asking for a tax view, once a live workspace exists."],
      links: [{ label: "What the sample does contain", href: "/dashboard" }],
    });
  }

  return reply(question, {
    directAnswer:
      "This demo advisor can only answer from the Bloom Fashion November sample, and only for the suggested questions. A live model is not connected, so it will not invent an analysis for a question the sample cannot support.",
    figures: [
      { label: "Sample revenue", value: formatMoney(november.revenue) },
      { label: "Sample estimated profit", value: formatMoney(profitOf(november)) },
    ],
    explanation:
      "Ask about hiring, profit movement, expenses, performance or what to watch this month. If the records required for an answer are missing, the honest result is to say so.",
    risks: ["A scripted demo response is not a review of your business."],
    nextSteps: ["Use a suggested question, or open the transactions the sample actually contains."],
    links: [{ label: "Review sample transactions", href: "/dashboard/import" }],
  });
}

export const demoAdvisor: AdvisorService = {
  async ask(question: string) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    if (question.toLowerCase().includes("simulate error")) {
      throw new Error("The demo advisor stopped before preparing a response. No analysis was run.");
    }
    return answerFromSample(question);
  },
};

export const suggestedQuestions = [
  "Can I afford another employee?",
  "Why did profit decrease?",
  "Where can I reduce expenses?",
  "How is my business performing?",
  "What should I pay attention to this month?",
];
