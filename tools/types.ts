import type ts from "typescript";
import type { EventObject, StateNodeConfig } from "xstate";

export type Markup = { attributes: Record<string, string>; tag: string };

export type Folder = { fallback: Markup[]; folder: string; markup: Markup[] };

export type Violation = {
  descendant: string;
  file: string;
  folder: string;
  rule: string;
};

// First snapshot actions run during render. XState selects inert actions without executing the chart's functions.
export type Callable =
  | ts.ArrowFunction
  | ts.FunctionDeclaration
  | ts.FunctionExpression;

export type Binding = {
  parameter: ts.ParameterDeclaration;
  path: readonly string[];
};

export type Finding = {
  column: number;
  file: string;
  line: number;
  message: string;
};

export type Configuration = StateNodeConfig<
  Record<string, never>,
  EventObject,
  never,
  never,
  never,
  never,
  string,
  unknown,
  EventObject,
  Record<string, never>
>;

export type Action = Exclude<
  Configuration["entry"],
  readonly unknown[] | undefined
>;

export type Transition = Exclude<
  Configuration["always"],
  readonly unknown[] | undefined
>;

export type Inspection = {
  bindings: readonly Binding[];
  checker: ts.TypeChecker;
  findings: Finding[];
  outcomes: boolean[];
};

export type StaticTask = {
  args: readonly string[];
  command: string;
  name: string;
};

export type StaticTaskResult = {
  code: number;
  durationMs: number;
  name: string;
  output: string;
};
