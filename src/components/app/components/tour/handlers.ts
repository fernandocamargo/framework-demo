import { startTransition } from "react";

import { open } from "./helpers/navigation";

// The launcher is mounted, so its event takes the lab's change and React Router takes the
// navigation. The panel's first step can do neither while it mounts. React Router ignores a
// navigation made before its component mounts. A change to the lab while React renders the panel
// renders the lab again and restarts the pending navigation, until React expires it after 5 s. The
// faults clear before the navigation reads the catalogue.
// Keep navigation in a transition so route suspension cannot block the disclosure's urgent update.
export const start =
  ({ change, navigate }) =>
  (expanded: boolean) => {
    if (!expanded) return;

    change({ failureRate: 0, force: 0, latency: 0, offline: false });
    startTransition(open.bind(undefined, navigate));
  };
