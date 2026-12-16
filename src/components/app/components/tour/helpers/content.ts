import { createElement, Fragment, lazy, Suspense } from "react";
import type { ComponentType } from "react";
import { DisclosurePanel } from "react-aria-components";
import type { DisclosureRenderProps } from "react-aria-components";

import Launcher from "@/components/app/components/tour/components/launcher";
import type { Props } from "@/components/app/components/tour/components/panel/types";

import { load } from "./panel";

export const Panel = lazy(load);

export const close = (disclosure: DisclosureRenderProps["state"]) =>
  disclosure.collapse();

export const render = (
  {
    label,
    loading,
    shortcut,
  }: { label: string; loading: string; shortcut: string },
  Panel: ComponentType<Props>,
  { isExpanded, state }: DisclosureRenderProps,
) =>
  createElement(
    Fragment,
    null,
    createElement(Launcher, { disclosure: state, label, shortcut }),
    createElement(
      DisclosurePanel,
      null,
      isExpanded &&
        createElement(
          Suspense,
          {
            fallback: createElement(
              "div",
              { "aria-busy": "true", "data-loading": "" },
              createElement("header", null, createElement("h2", null, label)),
              createElement(
                "p",
                { "data-loading-text": "", role: "status" },
                loading,
              ),
              createElement(
                "ul",
                { "aria-hidden": "true" },
                createElement("li"),
                createElement("li"),
              ),
            ),
          },
          createElement(Panel, { close: close.bind(undefined, state) }),
        ),
    ),
  );
