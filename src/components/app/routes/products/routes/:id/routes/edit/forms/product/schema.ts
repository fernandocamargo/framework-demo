import { Schema } from "effect";

export const decode = Schema.NonEmptyString.pipe(
  Schema.decodeTo(Schema.NumberFromString),
);

export default Schema.Struct({
  brand: Schema.String,
  category: Schema.NonEmptyString,
  description: Schema.String,
  price: decode.check(Schema.isGreaterThan(0)),
  stock: decode.check(Schema.isGreaterThanOrEqualTo(0)),
  title: Schema.Trim.check(Schema.isNonEmpty()),
});
