import { createElement } from "react";

import type { Category } from "@/services/products/types";

export const render = ({ name, slug }: Category) =>
  createElement("option", { key: slug, value: slug }, name);

export const create = (categories: Category[]) => categories.map(render);
