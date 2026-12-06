import { createElement, Fragment, Suspense } from "react";
import type { ComponentType } from "react";
import { Button, DisclosurePanel } from "react-aria-components";
import type { DisclosureRenderProps } from "react-aria-components";
import { createPortal } from "react-dom";

import type { Props } from "@/components/app/components/lab/components/panel/types";
import type { Launcher } from "@/components/app/components/lab/types";
import { find } from "@/helpers/portal";

export const render = (
  { faults, label, loading, title }: Launcher,
  Panel: ComponentType<Props>,
  { isExpanded, state }: DisclosureRenderProps,
) =>
  createElement(
    Fragment,
    null,
    createElement(
      Button,
      { "aria-controls": "network-lab", "aria-label": label, slot: "trigger" },
      title,
      faults > 0 && createElement("data", { value: faults }, faults),
    ),
    createElement(
      DisclosurePanel,
      null,
      isExpanded &&
        createPortal(
          createElement(
            Suspense,
            { fallback: createElement("output", null, loading) },
            createElement(Panel, { disclosure: state }),
          ),
          find() ?? document.body,
        ),
    ),
  );
