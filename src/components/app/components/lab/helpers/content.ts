import { createElement, Fragment, Suspense } from "react";
import type { ButtonHTMLAttributes, ComponentType } from "react";
import type { DisclosureRenderProps } from "react-aria-components";
import { createPortal } from "react-dom";

import type { Props } from "@/components/app/components/lab/components/panel/types";
import type { Launcher } from "@/components/app/components/lab/types";
import { find } from "@/helpers/portal";

export const toggle = (disclosure: DisclosureRenderProps["state"]) =>
  disclosure.toggle();

export const render = (
  { faults, label, loading, title }: Launcher,
  Panel: ComponentType<Props>,
  { isExpanded, state }: Pick<DisclosureRenderProps, "isExpanded" | "state">,
) => {
  const trigger: ButtonHTMLAttributes<HTMLButtonElement> = {
    "aria-controls": "network-lab",
    "aria-expanded": isExpanded,
    "aria-label": label,
    className: "react-aria-Button",
    onClick: toggle.bind(undefined, state),
    type: "button",
  };

  return createElement(
    Fragment,
    null,
    createElement(
      "button",
      trigger,
      title,
      faults > 0 && createElement("data", { value: faults }, faults),
    ),
    isExpanded &&
      createPortal(
        createElement(
          Suspense,
          { fallback: createElement("output", null, loading) },
          createElement(Panel, { disclosure: state }),
        ),
        find() ?? document.body,
      ),
  );
};
