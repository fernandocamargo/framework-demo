import type { Mocks } from "framework";

import { save } from "./props";
import type { Props } from "./types";

export default {
  saving: {
    enabled: false,
    label: "Save product",
    saving: true,
    shortcut: "Save the product",
    submit: save,
  },
  typical: {
    enabled: true,
    label: "Save product",
    shortcut: "Save the product",
    submit: save,
  },
} satisfies Mocks<Props>;
