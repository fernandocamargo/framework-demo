import type { Plugin, PluginOption } from "vite";

export type FrameworkOptions = {
  cwd?: string;
  root: string;
  runtime: string;
  types?: string;
};

export default function framework(options: FrameworkOptions): Plugin;

export function core(
  options: Pick<FrameworkOptions, "root" | "runtime">,
): PluginOption[];

export function run(
  arguments_: string[],
  cwd?: string,
  runtime?: string,
): { code: number; output: string };

export const runtime: string;
