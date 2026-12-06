import type { NavigateFunction, To } from "react-router";

export const navigate = (change: NavigateFunction, target: To | undefined) => {
  if (target) return change(target);
};
