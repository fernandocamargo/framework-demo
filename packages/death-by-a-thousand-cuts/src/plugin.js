import { fileURLToPath } from "node:url";

export { run } from "./dist/framework/cli/index.js";

export { default as core } from "./dist/framework/plugin/core.js";

export { default } from "./dist/framework/plugin/index.js";

export const runtime = fileURLToPath(
  new URL("./dist/framework/runtime/index.ts", import.meta.url),
);
