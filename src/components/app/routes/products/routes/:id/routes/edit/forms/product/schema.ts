import { Schema } from "effect";

export const decode = Schema.String.check(
  Schema.isNonEmpty({ message: "missing" }),
).pipe(
  Schema.decodeTo(
    Schema.NumberFromString.check(Schema.isFinite({ message: "number" })),
  ),
);

export default Schema.Struct({
  brand: Schema.String,
  category: Schema.String.check(Schema.isNonEmpty({ message: "missing" })),
  description: Schema.String,
  price: decode.check(Schema.isGreaterThan(0, { message: "range" })),
  stock: decode.check(
    Schema.isGreaterThanOrEqualTo(0, { message: "range" }),
    Schema.isInt({ message: "integer" }),
  ),
  title: Schema.Trim.check(Schema.isNonEmpty({ message: "missing" })),
});
