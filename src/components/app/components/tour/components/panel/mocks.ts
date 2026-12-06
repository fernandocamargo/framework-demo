import type { Mocks } from "framework";

import { ignore } from "./helpers/examples";
import type { Props } from "./types";

export default {
  typical: { close: ignore },
} satisfies Mocks<Props>;
