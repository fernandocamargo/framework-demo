import type { MouseEvent } from "react";

export const prevent = (event: MouseEvent<HTMLAnchorElement>) =>
  event.preventDefault();
