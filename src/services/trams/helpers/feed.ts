import {
  filter,
  fromEventPattern,
  map,
  merge,
  sampleTime,
  scan,
  startWith,
  timer,
} from "rxjs";

import { POSITION_BATCH_MS, POSITION_TTL } from "@/services/trams/constants";
import type { Position } from "@/services/trams/types";

import { readPosition } from "./position";

export const stop = (
  _receive: (text: string) => void,
  unsubscribe: () => void,
) => unsubscribe();

export const isPresent = <Value>(value: undefined | Value): value is Value =>
  value !== undefined;

export const isFresh = ({ received }: Position) =>
  Date.now() - received <= POSITION_TTL;

export const find = (id: string, { marker }: Position) => marker.id === id;

export const collect = (
  positions: Position[],
  update: ReturnType<typeof readPosition>,
) => {
  const fresh = positions.filter(isFresh);

  if (!update) return fresh;
  const previous = fresh.find(find.bind(undefined, update.marker.id));

  if (previous && previous.time >= update.time) return fresh;
  const next = { ...update, received: Date.now() };

  return previous ? fresh.map(replace.bind(undefined, next)) : [...fresh, next];
};

export const read = ({ marker }: Position) => marker;

export const project = (positions: Position[]) => positions.map(read);

export const watch = (
  subscribe: (receive: (text: string) => void) => () => void,
) =>
  merge(
    fromEventPattern<string>(subscribe, stop).pipe(
      map(readPosition),
      filter(isPresent),
    ),
    timer(POSITION_BATCH_MS, POSITION_BATCH_MS).pipe(map(expire)),
  ).pipe(
    scan(collect, []),
    sampleTime(POSITION_BATCH_MS),
    map(project),
    startWith([]),
  );

export const replace = (next: Position, previous: Position) =>
  next.marker.id === previous.marker.id ? next : previous;

export const expire = () => undefined;
