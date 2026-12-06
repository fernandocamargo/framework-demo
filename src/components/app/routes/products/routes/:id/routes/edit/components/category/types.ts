import type { Values } from "@/components/app/routes/products/routes/:id/routes/edit/types";
import type { Changes } from "@/services/products/types";
import type { Field } from "framework";

export type Props = {
  choose: string;
  field: Field<Values, "category", Changes>;
  label: string;
  problem: string;
};
