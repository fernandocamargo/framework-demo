import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  dark: { kind: "mode", label: "dark", pressed: true },
  selected: { kind: "skin", label: "atelier", pressed: true },
  typical: { kind: "skin", label: "atelier", pressed: false },
} satisfies Mocks<Props>;
