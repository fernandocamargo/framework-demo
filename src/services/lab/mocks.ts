import type { Mocks } from "framework";

import type { forget, observe } from "./index";

export default {
  forget: { typical: undefined },
  observe: { typical: undefined },
} satisfies Mocks<{ forget: typeof forget; observe: typeof observe }>;
