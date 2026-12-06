import { isDetailed } from "@/services/products/helpers/validation";
import type { StateDone } from "framework";

export const read = (product: StateDone["output"]) => {
  if (!isDetailed(product)) throw new Error("Missing product title.");

  return product.title;
};
