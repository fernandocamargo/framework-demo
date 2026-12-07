import { createElement, Fragment } from "react";
import type { ContextType, ReactNode } from "react";
import { Outlet, UNSAFE_RouteContext as RouteContext } from "react-router";

export const render = (intent: EventTarget) =>
  createElement(Outlet, { context: intent });

export const provide = (
  children: ReactNode,
  intent: EventTarget,
  context: ContextType<typeof RouteContext>,
) =>
  createElement(
    RouteContext,
    { value: { ...context, outlet: createElement(Fragment, null, children) } },
    render(intent),
  );

export const connect = (children: ReactNode, intent: EventTarget) => {
  const properties = { children: provide.bind(undefined, children, intent) };

  return createElement(RouteContext.Consumer, properties);
};
