import type { Route } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { build } from "vite";

export const serve = async (route: Route) => {
  const built = await build({
    build: {
      minify: false,
      rolldownOptions: {
        input: fileURLToPath(
          new URL("./cancellation-shared.html", import.meta.url),
        ),
        output: {
          codeSplitting: false,
        },
      },
      write: false,
    },
    configFile: false,
    logLevel: "silent",
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("../../src", import.meta.url)),
        framework: "@everything-dies/death-by-a-thousand-cuts",
      },
    },
  });

  if (Array.isArray(built) || !("output" in built))
    throw new Error("Expected one cancellation fixture bundle.");

  const script = built.output.find(isScript);

  if (script?.type !== "chunk")
    throw new Error("Missing cancellation fixture script.");

  await route.fulfill({
    body: `<!doctype html><html lang="en"><title>Shared cancellation</title><body><script type="module">${script.code}</script></body></html>`,
    contentType: "text/html",
  });
};

export const isScript = ({ type }: { type: string }) => type === "chunk";
