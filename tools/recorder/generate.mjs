import { createReadStream } from "node:fs";
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

import { approveDraft } from "./extension/adapter.mjs";

export const generate = (input) => {
  if (
    !input ||
    Object.keys(input).sort().join(",") !==
      "contract,expected,query,steps,version"
  ) {
    throw new Error("Unsupported recorder draft.");
  }

  const { expected, query, ...draft } = input;
  approveDraft(draft, query, expected);

  return `import { test } from "@playwright/test";\n\nimport { settle } from "./fixtures/navigation.ts";\nimport { mockProducts } from "./fixtures/products.ts";\nimport { searchProducts } from "./fixtures/recorder.ts";\nimport { enter, mockSession } from "./fixtures/session.ts";\n\ntest("reviewed product search replay", async ({ page }) => {\n  await mockSession(page);\n  await mockProducts(page);\n  await page.goto("/products");\n  await enter(page);\n  await settle(page);\n  await searchProducts(page, ${JSON.stringify(query)}, ${JSON.stringify(expected)});\n});\n`;
};

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [input, output] = process.argv.slice(2);

  if (!input || !output)
    throw new Error(
      "Usage: node tools/recorder/generate.mjs reviewed.json output.spec.ts",
    );
  const maxBytes = 32 * 1024;
  const chunks = [];

  for await (const chunk of createReadStream(input, { end: maxBytes })) {
    chunks.push(chunk);
  }

  const contents = Buffer.concat(chunks);

  if (contents.length > maxBytes)
    throw new Error("Recorder draft exceeds 32 KiB.");
  await writeFile(output, generate(JSON.parse(contents.toString("utf8"))));
}
