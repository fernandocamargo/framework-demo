import { Schema } from "effect";

export default Schema.Struct({
  password: Schema.String.check(Schema.isNonEmpty({ message: "missing" })),
  username: Schema.String.check(Schema.isNonEmpty({ message: "missing" })),
});
