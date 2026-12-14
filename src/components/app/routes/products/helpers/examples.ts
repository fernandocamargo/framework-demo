import messages from "@/components/app/routes/products/i18n";
import { messagesOf } from "framework/testing";

export const format = messagesOf(
  { default: messages },
  "en",
  undefined,
  "components/app/routes/products",
).summary;
