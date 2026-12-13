import { startTransition, useState, useSyncExternalStore } from "react";
import type { Dispatch, SetStateAction } from "react";

import {
  countActive,
  IDLE_SNAPSHOT,
  snapshotOf,
  subscribeActivityWatcher,
} from "./activity-bus.ts";
import type {
  ActivityFilter,
  ActivityHolder,
  ActivitySnapshot,
  ActivityViewProps,
} from "./types.ts";

export const ignore = () => undefined;

export const createHolder = (): ActivityHolder => ({ current: IDLE_SNAPSHOT });

export const reconcileSnapshot = (
  where: ActivityFilter | undefined,
  only: "busy" | "count",
  previous: ActivitySnapshot,
): ActivitySnapshot => {
  const count = countActive(where);
  const busy = count > 0;

  if (previous.busy === busy && (only === "busy" || previous.count === count))
    return previous;

  return snapshotOf(count, only);
};

export const commitSnapshot = (
  setSnapshot: Dispatch<SetStateAction<ActivitySnapshot>>,
  next: ActivitySnapshot,
) => {
  setSnapshot(next);
};

export const syncSnapshot = (
  holder: ActivityHolder,
  where: ActivityFilter | undefined,
  only: "busy" | "count",
  setSnapshot: Dispatch<SetStateAction<ActivitySnapshot>>,
) => {
  const next = reconcileSnapshot(where, only, holder.current);

  if (next === holder.current) return;

  holder.current = next;
  startTransition(commitSnapshot.bind(undefined, setSnapshot, next));
};

export const attachActivity = (
  holder: ActivityHolder,
  where: ActivityFilter | undefined,
  only: "busy" | "count",
  setSnapshot: Dispatch<SetStateAction<ActivitySnapshot>>,
) => {
  const sync = syncSnapshot.bind(undefined, holder, where, only, setSnapshot);
  const stop = subscribeActivityWatcher(sync);
  sync();

  return stop;
};

/**
 * Reactive UI boundary over the framework activity bus. Subscribes after commit with a
 * constant snapshot and updates inside a transition only when the filtered busy/count state
 * actually transitions, preventing concurrent tearing discards and wasted renders.
 */
export const Activity = ({
  children,
  only = "busy",
  where,
}: ActivityViewProps) => {
  const [holder] = useState(createHolder);
  const [snapshot, setSnapshot] = useState<ActivitySnapshot>(IDLE_SNAPSHOT);

  useSyncExternalStore(
    attachActivity.bind(undefined, holder, where, only, setSnapshot),
    ignore,
    ignore,
  );

  return children(snapshot);
};
