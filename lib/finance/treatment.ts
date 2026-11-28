import type { Category, Treatment } from "@/lib/types";

export function treatmentOf(category: Category): Treatment {
  switch (category) {
    case "Sales revenue":
      return "revenue";
    case "Inventory":
    case "Salaries":
    case "Marketing":
    case "Logistics":
    case "Other expenses":
      return "operating_expense";
    case "Owner drawings":
    case "Transfers":
    case "Loans":
    case "Personal spending":
      return "excluded";
    default:
      return "unresolved";
  }
}

export function treatmentLabel(treatment: Treatment) {
  switch (treatment) {
    case "revenue":
      return "Counts as revenue";
    case "operating_expense":
      return "Operating expense";
    case "excluded":
      return "Excluded from profit";
    default:
      return "Needs a decision";
  }
}
