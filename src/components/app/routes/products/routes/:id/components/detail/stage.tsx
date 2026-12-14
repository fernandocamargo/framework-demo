import type { PropsWithChildren } from "react";
import { Dialog } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/constants";

export const render = ({ children }: PropsWithChildren) => (
  <Dialog aria-labelledby={TITLE}>{children}</Dialog>
);

export default render;
