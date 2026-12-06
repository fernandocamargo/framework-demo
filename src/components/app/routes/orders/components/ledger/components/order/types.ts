import type { format } from "@/components/app/routes/orders/components/ledger/helpers/rows";

export type Props = ReturnType<typeof format> & {
  itemsText: string;
  number: string;
  query?: string;
};
