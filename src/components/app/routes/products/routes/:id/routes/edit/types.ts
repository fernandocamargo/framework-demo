import type { UseFormReturn } from "@everything-dies/paso-inferior";
import type { NavigateFunction } from "react-router";

import type { Changes, Detailed } from "@/services/products/types";

export type Read = Partial<Detailed>;

export type Props = { intent?: EventTarget };

export type Events = {
  close: { navigation?: boolean };
  discard: object;
  keepEditing: object;
  keepMine: { changes: Changes };
  read: { data: Read };
  save: { changes: Changes };
  takeTheirs: { product: Read };
};

export type Context = {
  baseline?: Read;
  changed: boolean;
  error: string;
  navigation?: boolean;
};

export type Values = Record<keyof Changes, string>;

export type DraftControl = Pick<UseFormReturn<Values>, "getValues">;

export type Destination = { navigate: NavigateFunction; query: string };
