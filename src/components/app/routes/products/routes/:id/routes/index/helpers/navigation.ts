import type { NavigateFunction } from "react-router";

// The same way out as the modal's: React Aria needs the page's inertness gone before it gives the
// focus back to the row.
export const leave = (
  navigate: NavigateFunction,
  parameters: URLSearchParams,
) =>
  navigate(
    { pathname: "/products", search: parameters.toString() },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
