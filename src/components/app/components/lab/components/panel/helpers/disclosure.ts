import type { DisclosureRenderProps } from "react-aria-components";

export const close = (disclosure: DisclosureRenderProps["state"]) =>
  disclosure.collapse();
