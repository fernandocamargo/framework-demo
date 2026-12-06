import type { Mocks } from "framework";

import { toast } from "./helpers/examples";
import type { Props } from "./types";

export default {
  typical: { toast },
} satisfies Mocks<Props>;
