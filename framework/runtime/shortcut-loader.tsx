import { lazy, Suspense } from "react";

import { queries } from "./queries";
import type { ShortcutProps as Props } from "./types.ts";

// idle() waits for the shortcuts, so tests press keys only after the library registers them.
export const importShortcuts = () => import("./shortcuts");

export const load = () =>
  queries.fetchQuery({
    queryFn: importShortcuts,
    queryKey: ["framework", "load", "shortcuts"],
    retry: false,
    staleTime: Infinity,
  });

export const Registration = lazy(load);

export const Register = (props: Props) => (
  <Suspense fallback={null}>
    <Registration {...props} />
  </Suspense>
);

export default Register;
