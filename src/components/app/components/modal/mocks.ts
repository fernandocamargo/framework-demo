import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  alert: {
    children: "Confirm this action.",
    label: "Confirm",
    pathname: "/products",
    role: "alertdialog",
  },
  typical: {
    children: "Dialog content",
    label: "Dialog",
    pathname: "/products",
  },
} satisfies Mocks<Props>;
