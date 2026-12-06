import type { Mocks } from "framework";

import type { forget } from "./index";

export default {
  forget: { typical: undefined },
} satisfies Mocks<{ forget: typeof forget }>;
