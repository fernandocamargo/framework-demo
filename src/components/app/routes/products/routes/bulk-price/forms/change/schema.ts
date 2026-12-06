import { Schema } from "effect";

import { diagnose } from "@/components/app/routes/products/routes/bulk-price/rule";
import type { Rule } from "@/components/app/routes/products/routes/bulk-price/types";

export const validate = (rule: Rule) => {
  const problem = diagnose(rule);

  return problem ? { issue: problem, path: ["percent"] } : undefined;
};

export default Schema.Struct({
  category: Schema.String,
  direction: Schema.Literals(["decrease", "increase"]),
  percent: Schema.NonEmptyString.pipe(Schema.decodeTo(Schema.NumberFromString)),
  selected: Schema.Array(Schema.String),
}).check(Schema.makeFilter(validate));
