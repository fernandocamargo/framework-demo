import type { Changes } from "@/services/products/types";

import { prepare } from "./values";

export const send = (
  dispatch: (event: { changes: Changes; type: "keepMine" | "save" }) => void,
  allowed: boolean,
  type: "keepMine" | "save",
  values: Changes,
) => {
  if (allowed) dispatch({ changes: prepare(values), type });
};

export const invoke = (submit: () => Promise<void>) => submit();
