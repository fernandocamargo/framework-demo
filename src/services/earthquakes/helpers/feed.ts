import {
  catchError,
  defer,
  exhaustMap,
  filter,
  map,
  merge,
  Observable,
  of,
  retry,
  scan,
  share,
  startWith,
  Subject,
  switchMap,
  take,
  timer,
} from "rxjs";
import type { Subscriber } from "rxjs";

import { iterate } from "@/helpers/feed";
import { LIMIT, POLL_MS, RECONNECT_MS } from "@/services/earthquakes/constants";
import type {
  FeedSource,
  Quake,
  Snapshot,
  Update,
} from "@/services/earthquakes/types";
import { report } from "framework";

import { isMessageText, parseMessage } from "./event";

export const compare = (first: Quake, second: Quake) =>
  second.time - first.time;

export const has = (id: string, quake: Quake) => quake.id === id;

export const differs = (id: string, quake: Quake) => quake.id !== id;

export const revise = (
  previous: readonly Quake[],
  quake: Quake,
): readonly Quake[] => {
  const found = previous.find(has.bind(undefined, quake.id));

  return found && found.revised >= quake.revised
    ? previous
    : [...previous.filter(differs.bind(undefined, quake.id)), quake];
};

export const collect = (snapshot: Snapshot, update: Update): Snapshot => ({
  ...snapshot,
  ...update,
  catalogue:
    snapshot.catalogue === "ready"
      ? "ready"
      : (update.catalogue ?? snapshot.catalogue),
  events: update.events
    ? [...update.events.reduce(revise, snapshot.events)]
        .sort(compare)
        .slice(0, LIMIT)
    : snapshot.events,
});

export const receive = (
  subscriber: Subscriber<Update>,
  { data }: MessageEvent<unknown>,
) => {
  const quake = isMessageText(data) && parseMessage(data);

  if (quake) subscriber.next({ events: [quake] });
};

export const announce = (subscriber: Subscriber<Update>) =>
  subscriber.next({ socket: "live" });

export const close = (subscriber: Subscriber<Update>) => {
  subscriber.next({ socket: "reconnecting" });
  subscriber.error(new Error("The earthquake connection closed."));
};

export const start = (
  connect: FeedSource["connect"],
  subscriber: Subscriber<Update>,
) => {
  const socket = connect();
  socket.addEventListener("open", announce.bind(undefined, subscriber));
  socket.addEventListener("message", receive.bind(undefined, subscriber));
  socket.addEventListener("close", close.bind(undefined, subscriber));

  return socket.close.bind(socket);
};

export const connect = (source: FeedSource) =>
  new Observable<Update>(start.bind(undefined, source.connect)).pipe(
    retry({ delay: reconnect }),
    startWith<Update>({ socket: "connecting" }),
  );

export const reconnect = (cause: unknown) => {
  report(cause, {
    folder: "services/earthquakes",
    handled: true,
    inline: true,
    source: "socket",
    surface: "read",
  });

  return timer(RECONNECT_MS);
};

export const ready = (events: Quake[]): Update => ({
  catalogue: "ready",
  events,
});

export const recover = (cause: unknown) =>
  of<Update>({
    catalogue: cause instanceof Error ? cause : Error(String(cause)),
  });

export const accept = (snapshot: Snapshot, update: Update) => {
  if (update.catalogue instanceof Error)
    report(update.catalogue, {
      folder: "services/earthquakes",
      inline: snapshot.catalogue !== "ready",
      source: "catalogue",
      surface: "read",
    });

  return collect(snapshot, update);
};

export const load = (source: FeedSource, signal: AbortSignal) =>
  defer(source.recent.bind(undefined, signal)).pipe(
    map(ready),
    catchError(recover),
    startWith<Update>({ catalogue: "loading" }),
  );

export const isReady = (update: Update) => update.catalogue === "ready";

export const open = (source: FeedSource) => connect(source);

export const watch = (source: FeedSource, signal: AbortSignal) => {
  const attempts = new Subject<void>();

  const catalogue = merge(timer(0, POLL_MS), attempts).pipe(
    exhaustMap(load.bind(undefined, source, signal)),
    share(),
  );

  const initial: Snapshot = {
    catalogue: "loading",
    events: [],
    retry: attempts.next.bind(attempts),
    satellite: source.satellite,
    socket: "connecting",
  };

  const updates = merge(
    catalogue,
    catalogue.pipe(
      filter(isReady),
      take(1),
      switchMap(open.bind(undefined, source)),
    ),
  );

  return iterate(
    updates.pipe(scan(accept, initial), startWith(initial)),
    signal,
  );
};

/** The query retains the newest revisions when a subscription starts again. */
export const retain = (previous: null | Snapshot, current: Snapshot) =>
  collect(previous ?? current, current);
