import type { Dispatch, ReactNode, SetStateAction } from "react";
import { useState } from "react";

import type { DisclosureProps, DisclosureState } from "./types.ts";

export const apply = (
  setExpanded: Dispatch<SetStateAction<boolean>>,
  onExpandedChange: ((expanded: boolean) => void) | undefined,
  next: boolean,
) => {
  setExpanded(next);
  onExpandedChange?.(next);
};

export const createState = (
  isExpanded: boolean,
  setExpanded: Dispatch<SetStateAction<boolean>>,
  onExpandedChange?: (expanded: boolean) => void,
): DisclosureState => ({
  collapse: apply.bind(undefined, setExpanded, onExpandedChange, false),
  expand: apply.bind(undefined, setExpanded, onExpandedChange, true),
  isExpanded,
  setExpanded: apply.bind(undefined, setExpanded, onExpandedChange),
  toggle: apply.bind(undefined, setExpanded, onExpandedChange, !isExpanded),
});

export const Disclosure = ({
  children,
  className,
  onExpandedChange,
}: DisclosureProps): ReactNode => {
  const [isExpanded, setExpanded] = useState(false);
  const state = createState(isExpanded, setExpanded, onExpandedChange);

  return <div className={className}>{children({ isExpanded, state })}</div>;
};

export default Disclosure;
