import { Schema } from "effect";

import { diagnose } from "@/components/app/routes/products/routes/bulk-price/rule";
import type { Rule } from "@/components/app/routes/products/routes/bulk-price/types";

export const validateDecrease = (rule: Rule) =>
  diagnose(rule) === "decreaseTooLarge"
    ? { issue: "decreaseTooLarge", path: ["percent"] }
    : undefined;

export const validateIncrease = (rule: Rule) =>
  diagnose(rule) === "increaseTooLarge"
    ? { issue: "increaseTooLarge", path: ["percent"] }
    : undefined;

export default Schema.Struct({
  category: Schema.String,
  direction: Schema.Literals(["decrease", "increase"]).annotate({
    message: "direction",
  }),
  percent: Schema.String.check(Schema.isNonEmpty({ message: "missing" }))
    .pipe(
      Schema.decodeTo(
        Schema.NumberFromString.check(Schema.isFinite({ message: "number" })),
      ),
    )
    .check(Schema.isGreaterThan(0, { message: "none" })),
  selected: Schema.Array(Schema.String),
}).check(
  Schema.makeFilter(validateDecrease, { message: "decreaseTooLarge" }),
  Schema.makeFilter(validateIncrease, { message: "increaseTooLarge" }),
);
