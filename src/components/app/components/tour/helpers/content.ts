import { createElement, Fragment, Suspense } from "react";
import type { ComponentType } from "react";
import type { DisclosureRenderProps } from "react-aria-components";

import Launcher from "@/components/app/components/tour/components/launcher";
import type { Props } from "@/components/app/components/tour/components/panel/types";

export const close = (disclosure: DisclosureRenderProps["state"]) =>
  disclosure.collapse();

export const render = (
  {
    label,
    loading,
    shortcut,
  }: { label: string; loading: string; shortcut: string },
  Panel: ComponentType<Props>,
  { isExpanded, state }: Pick<DisclosureRenderProps, "isExpanded" | "state">,
) =>
  createElement(
    Fragment,
    null,
    createElement(Launcher, { disclosure: state, label, shortcut }),
    isExpanded &&
      createElement(
        "div",
        null,
        createElement(
          Suspense,
          { fallback: createElement("p", { role: "status" }, loading) },
          createElement(Panel, { close: close.bind(undefined, state) }),
        ),
      ),
  );
