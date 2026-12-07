import type { Changes, Detailed } from "@/services/products/types";

export type Read = Partial<Detailed>;

export type Props = { inert?: boolean; intent?: EventTarget };

export type Events = {
  close: object;
  discard: object;
  keepEditing: object;
  keepMine: { changes: Changes };
  read: { data: Read };
  save: { changes: Changes };
  takeTheirs: { product: Read };
};

export type Context = { baseline?: Read; changed: boolean; error: string };

export type Values = Record<keyof Changes, string>;
