export const DEMOS = [
  { password: "emilyspass", username: "emilys" },
  { password: "oliviawpass", username: "oliviaw" },
  { password: "averyppass", username: "averyp" },
] as const;

export const LOW_STOCK = 5;
export const CURRENCY = "USD";

export const AVAILABILITY = {
  in: "https://schema.org/InStock",
  low: "https://schema.org/LimitedAvailability",
  out: "https://schema.org/OutOfStock",
};
