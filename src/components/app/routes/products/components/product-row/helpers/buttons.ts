import { createElement } from "react";
import type { ComponentProps } from "react";
import type { ButtonRenderProps } from "react-aria-components";

// Keep aria-busy on the native button because React Aria filters this attribute.
export const render = (
  properties: ComponentProps<"button">,
  { isPending }: ButtonRenderProps,
) => createElement("button", { ...properties, "aria-busy": isPending });
