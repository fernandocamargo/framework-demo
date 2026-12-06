import type { Query } from "@/services/products/types";
import type { Message } from "framework";

export type Props = {
  filter: "both" | "category" | "none" | "q";
  filters: Query;
  query: string;
  summary: Message<"components/app/routes/products/summary">;
  title: string;
  total: number;
};
