import type { Mocks } from "framework";

import { describe } from "./helpers/examples";
import type { Props } from "./types";

export default {
  typical: describe(),
} satisfies Mocks<Props>;
