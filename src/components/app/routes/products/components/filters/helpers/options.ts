import { createElement } from "react";

import type { Category } from "@/services/products/types";

export const create = ({ name, slug }: Category) =>
  createElement("option", { key: slug, value: slug }, name);
