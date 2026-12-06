import type ts from "typescript";
import type { Node, SourceFile } from "typescript";

import type { load } from "./router.ts";

export type ScannedRoute = { folder: string; name: string; owner: string };

export type Equal<L, R> =
  (<T>() => T extends L ? 1 : 2) extends <T>() => T extends R ? 1 : 2
    ? true
    : false;

export type Diagnostic = {
  column: number;
  explanation: string;
  file: string;
  length: number;
  line: number;
  repair: string;
  rule: string;
  start: number;
};

export type CreateDiagnostic = (
  source: SourceFile,
  node: Node,
  rule: string,
  explanation: string,
  repair: string,
) => Diagnostic;

/** React Router supplies the keys and each hook's return type. */
export type Router = Awaited<ReturnType<typeof load>>;

export type RouteValue<Hook> = Hook extends (
  ...parameters: infer Parameters
) => infer Value
  ? [] extends Parameters
    ? Value
    : never
  : never;

export type RouteHooks = {
  [
    Key in keyof Router as Key extends `use${infer Name}`
      ? Name extends Capitalize<Name>
        ? Uncapitalize<Name> extends "data" | "outlet"
          ? never
          : RouteValue<Router[Key]> extends never
            ? never
            : Uncapitalize<Name>
        : never
      : never
  ]: RouteValue<Router[Key]>;
};

export type Entry = ts.PropertyAssignment | ts.ShorthandPropertyAssignment;
