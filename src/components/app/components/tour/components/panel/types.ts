import type languages from "@/store/slices/settings/i18n/locale/options";
import type appearances from "@/store/slices/settings/style/skin/options";

export type Appearance = {
  locale: (typeof languages)[number];
  skin: (typeof appearances)[number];
};

export type SignIn = {
  cookiesBlocked: string;
  refused: string;
};

// The state gallery renders the panel without its launcher.
export type Props = { close?: () => void };

export type Events = {
  back: object;
  leave: object;
  next: object;
};

export type Context = {
  before: Appearance | null;
  error: null | string;
  remote: boolean;
};
