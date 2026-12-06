import type { Values } from "@/components/app/routes/products/routes/bulk-price/types";

export const send = (
  dispatch: (event: { type: "preview"; values: Values }) => void,
  values: Values,
) => {
  document
    .getElementById("bulk-price-title")
    ?.closest<HTMLElement>('[role="dialog"]')
    ?.focus();
  dispatch({ type: "preview", values });
};

export const invoke = (submit: () => Promise<void>) => submit();

export const invalid = (send: (event: { type: "invalid" }) => void) =>
  send({ type: "invalid" });
