import type { PropsWithChildren } from "react";
import { UNSTABLE_ToastRegion as ToastRegion } from "react-aria-components";

import { queue } from "./helpers/examples";

export const render = ({ children }: PropsWithChildren) => (
  <ToastRegion queue={queue}>{children}</ToastRegion>
);

export default render;
