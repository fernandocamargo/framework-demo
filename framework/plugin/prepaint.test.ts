import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import vm from "node:vm";

import {
  buildPrepaintScript,
  extractPrepaint,
  injectPrepaint,
} from "./prepaint.ts";

export const runPrepaint = (
  scriptTag: string,
  options: { pathname: string; stored?: null | string },
) => {
  const match = /<script id="framework-prepaint">([\s\S]*?)<\/script>/u.exec(
    scriptTag,
  );

  assert.ok(match?.[1], "expected inline prepaint script");

  const appended: { id: string; textContent: string }[] = [];

  const sandbox = {
    document: {
      createElement: () => ({ id: "", textContent: "" }),
      head: {
        appendChild: (node: { id: string; textContent: string }) => {
          appended.push(node);

          return node;
        },
      },
    },
    localStorage: {
      getItem: () => options.stored ?? null,
    },
    location: { pathname: options.pathname },
  };

  vm.runInNewContext(match[1], sandbox);

  return appended[0] ?? null;
};

export const verifyExtraction = () => {
  const root = path.resolve(import.meta.dirname, "../../src");
  const config = extractPrepaint(root, "/framework-demo/");

  assert.ok(config);
  assert.equal(config.b, "/framework-demo");
  assert.equal(config.d, "default");
  assert.equal(config.k, "persist:stockroom-session");
  assert.equal(config.s.default?.c, "light");
  assert.equal(config.s.default?.h, "92");
  assert.equal(config.s.default?.r?.["/observatory"], "232");
  assert.equal(config.s.default?.r?.["/orders"], "304");
  assert.equal(config.s.default?.r?.["/report"], "62");
  assert.equal(config.s.default?.r?.["/stock"], "158");
  assert.equal(config.s.dark?.c, "dark");
  assert.equal(config.s.dark?.h, "92");
  assert.equal(config.s.dark?.r?.["/observatory"], "232");
  assert.equal(config.s.broadsheet?.bg, "#f1ebdf");
  assert.equal(config.s.broadsheet?.c, "light");
};

export const verifyExecution = () => {
  const root = path.resolve(import.meta.dirname, "../../src");
  const config = extractPrepaint(root, "/framework-demo/");

  assert.ok(config);
  const script = buildPrepaintScript(config);

  const observatoryLight = runPrepaint(script, {
    pathname: "/framework-demo/observatory",
  });

  assert.equal(observatoryLight?.id, "framework-prepaint-style");
  assert.match(observatoryLight?.textContent ?? "", /@layer reset\{:root\{/);
  assert.match(observatoryLight?.textContent ?? "", /--root-hue:232/);
  assert.match(observatoryLight?.textContent ?? "", /color-scheme:light/);

  const observatoryDark = runPrepaint(script, {
    pathname: "/framework-demo/observatory/",
    stored: JSON.stringify({
      "settings/style/skin": JSON.stringify("dark"),
    }),
  });

  assert.match(observatoryDark?.textContent ?? "", /--root-hue:232/);
  assert.match(observatoryDark?.textContent ?? "", /color-scheme:dark/);
  assert.match(
    observatoryDark?.textContent ?? "",
    /background:oklch\(0\.165 0\.018 var\(--root-hue\)\)/,
  );

  const nestedOrder = runPrepaint(script, {
    pathname: "/framework-demo/orders/42",
    stored: "{not valid json",
  });

  assert.match(nestedOrder?.textContent ?? "", /--root-hue:304/);
  assert.match(nestedOrder?.textContent ?? "", /color-scheme:light/);

  const broadsheet = runPrepaint(script, {
    pathname: "/framework-demo/observatory",
    stored: JSON.stringify({
      "settings/style/skin": JSON.stringify("broadsheet"),
    }),
  });

  assert.match(broadsheet?.textContent ?? "", /background:#f1ebdf/);
  assert.doesNotMatch(broadsheet?.textContent ?? "", /--root-hue:/);
};

export const verifyInjection = () => {
  const html =
    '<html><head><style id="document-reset">:root{}</style></head></html>';

  const script = '<script id="framework-prepaint"></script>';
  const injected = injectPrepaint(html, script);

  assert.match(
    injected,
    /<style id="document-reset">:root\{\}<\/style>\n {4}<script id="framework-prepaint"><\/script>/,
  );
  assert.equal(injectPrepaint(injected, script), injected);
  assert.equal(
    injectPrepaint("<html><head></head></html>", script),
    "<html><head></head></html>",
  );
};

await test(
  "prepaint extracts route hues and inherited dark canvas rules from root skins",
  verifyExtraction,
);

await test(
  "generated prepaint script writes a layered reset rule matching route and stored skin",
  verifyExecution,
);

await test(
  "prepaint injects once after document-reset and skips documents without it",
  verifyInjection,
);
