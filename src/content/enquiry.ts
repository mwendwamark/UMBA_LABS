export const needOptions = [
  { value: "website", label: "Website" },
  { value: "web-app", label: "Web app" },
  { value: "ecommerce", label: "E-commerce store" },
  { value: "ai-agent", label: "AI agent" },
  { value: "care-plan", label: "Care plan" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

// TODO: owner must confirm the budget ranges before launch.
export const budgetOptions = [
  { value: "under-100k", label: "Under KES 100,000" },
  { value: "100k-300k", label: "KES 100,000 to 300,000" },
  { value: "300k-700k", label: "KES 300,000 to 700,000" },
  { value: "above-700k", label: "Above KES 700,000" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const MAX_DETAILS_LENGTH = 1500;

// TODO: owner must confirm the reply time before launch.
export const REPLY_TIME = "within one working day";

export type NeedValue = (typeof needOptions)[number]["value"];
export type BudgetValue = (typeof budgetOptions)[number]["value"];
