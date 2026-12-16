import { createElement, Fragment, Suspense } from "react";
import type { ComponentType } from "react";
import { Button, DisclosurePanel } from "react-aria-components";
import type { DisclosureRenderProps } from "react-aria-components";
import { createPortal } from "react-dom";

import type { Props } from "@/components/app/components/lab/components/panel/types";
import type { Launcher } from "@/components/app/components/lab/types";
import { portalContainer } from "framework/ui";

export const render = (
  { className, faults, label, loading, title }: Launcher,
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
      faults > 0 &&
        createElement("data", { "aria-hidden": "true", value: faults }, faults),
    ),
    createElement(
      DisclosurePanel,
      null,
      isExpanded &&
        createPortal(
          createElement(
            Suspense,
            {
              fallback: createElement(
                "div",
                {
                  "aria-busy": "true",
                  className,
                  "data-loading": "",
                },
                createElement(
                  "header",
                  { "data-slot": "loading-head" },
                  createElement("h2", { "data-slot": "loading-title" }, title),
                  createElement(
                    "output",
                    { "data-loading-text": "", "data-slot": "loading-status" },
                    loading,
                  ),
                ),
                createElement(
                  "ul",
                  { "aria-hidden": "true" },
                  createElement("li"),
                  createElement("li"),
                  createElement("li"),
                ),
              ),
            },
            createElement(Panel, { disclosure: state }),
          ),
          portalContainer() ?? document.body,
        ),
    ),
  );
