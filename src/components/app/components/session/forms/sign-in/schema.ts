import { Schema } from "effect";

export default Schema.Struct({
  password: Schema.NonEmptyString,
  username: Schema.NonEmptyString,
});
