import type { Rule } from "./types";

export const change = (price: number, { direction, percent }: Rule) =>
  Math.max(
    0.01,
    Math.round(
      price * (1 + (direction === "increase" ? percent : -percent) / 100) * 100,
    ) / 100,
  );

export const diagnose = ({
  direction,
  percent,
}: Rule): "decreaseTooLarge" | "increaseTooLarge" | "none" | null =>
  !(percent > 0)
    ? "none"
    : direction === "decrease" && percent >= 100
      ? "decreaseTooLarge"
      : percent > 500
        ? "increaseTooLarge"
        : null;
