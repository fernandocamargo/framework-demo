import { queries } from "framework";

export const forget = () => () =>
  queries.resetQueries({ queryKey: ["framework", "read"] });
