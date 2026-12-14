import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  dark: { kind: "mode", label: "dark", pressed: true },
  selected: { kind: "skin", label: "broadsheet", pressed: true },
  typical: { kind: "skin", label: "broadsheet", pressed: false },
} satisfies Mocks<Props>;
