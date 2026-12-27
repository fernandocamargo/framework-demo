import { createFormControl } from "@everything-dies/paso-inferior";

import type { Props } from "@/components/app/routes/products/routes/:id/routes/edit/components/category/types";
import { defaults } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/defaults";
import type { Values } from "@/components/app/routes/products/routes/:id/routes/edit/types";
import type { Changes } from "@/services/products/types";

export const read = (form: Props["field"]["form"]) =>
  form.getFieldState("category").error?.message;

export const observe = (form: Props["field"]["form"], callback: () => void) =>
  form.subscribe({ callback, formState: { errors: true } });

export const describe = (): Props => {
  const form = createFormControl<Values, unknown, Changes>({
    defaultValues: defaults({ data: { category: "lighting" } }),
  });

  return {
    choose: "Choose a category",
    field: {
      change: form.register("category").onChange,
      form,
      id: "category-example-error",
      name: "category",
      read: read.bind(undefined, form),
      subscribe: observe.bind(undefined, form),
    },
    label: "Category",
    problem: "Choose a category.",
  };
};
