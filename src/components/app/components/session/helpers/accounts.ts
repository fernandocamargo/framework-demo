export const DEMOS = [
  { password: "emilyspass", username: "emilys" },
  { password: "oliviawpass", username: "oliviaw" },
  { password: "averyppass", username: "averyp" },
] as const;

export const match = (username: string, account: { username: string }) =>
  account.username === username;
