import { count } from "@/components/app/components/lab/helpers/faults";

import { countFailed } from "./helpers/entries";
import { identify } from "./helpers/products";

export default ({
  disclosure,
  routes: {
    location: { pathname },
  },
  session: {
    lab: {
      entries,
      settings,
      settings: { change },
    },
  },
}) => ({
  ...settings,
  activeFaults: count(settings),
  change,
  disclosure,
  entries,
  failedCount: countFailed(entries),
  product: identify(pathname),
});
