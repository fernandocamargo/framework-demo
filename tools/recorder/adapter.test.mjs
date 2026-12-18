import assert from "node:assert/strict";
import { test } from "node:test";

import { approveDraft, convertRecording } from "./extension/adapter.mjs";
import { generate } from "./generate.mjs";

const base = [
  {
    assertedEvents: [
      {
        title: "Stockroom",
        type: "navigation",
        url: "http://localhost:5181/products",
      },
    ],
    type: "navigate",
    url: "http://localhost:5181/products",
  },
  {
    selectors: [[String.raw`[data-flow-id='products\.search']`]],
    target: "main",
    type: "click",
  },
  {
    selectors: [[String.raw`[data-flow-id='products\.search']`]],
    target: "main",
    type: "change",
    value: "secret must not escape",
  },
  {
    selectors: [[String.raw`[data-flow-id='products\.applyFilters']`]],
    target: "main",
    type: "click",
  },
];

test("converts escaped single-quoted selectors, omits values, allows local result navigation", () => {
  const draft = convertRecording({
    steps: [
      ...base,
      { type: "navigate", url: "http://localhost:5181/products?q=secret" },
    ],
  });

  assert.deepEqual(draft, {
    contract: "showcase-product-search@1",
    steps: ["products.search", "products.applyFilters"],
    version: 1,
  });
  assert.equal(JSON.stringify(draft).includes("secret"), false);
});

test("rejects foreign navigation, XPath-only selectors, and asserted foreign navigation", () => {
  for (const steps of [
    [...base.slice(0, 3), { ...base[3], selectors: [["//button"]] }],
    [...base, { type: "navigate", url: "https://example.com" }],
    [...base, { type: "navigate", url: "http://127.0.0.1:5181/products" }],
    [
      {
        ...base[0],
        assertedEvents: [{ type: "navigation", url: "https://example.com" }],
      },
      ...base.slice(1),
    ],
    [
      base[0],
      {
        ...base[1],
        assertedEvents: [{ type: "navigation", url: "https://example.com" }],
      },
      ...base.slice(2),
    ],
  ])
    assert.throws(() => convertRecording({ steps }));
});

test("generates a test with independently approved inputs and expectations", () => {
  const draft = convertRecording({ steps: base });
  assert.throws(() => generate(draft));
  assert.match(
    generate(approveDraft(draft, "lamp", "oneLamp")),
    /searchProducts\(page, "lamp", "oneLamp"\)/,
  );
  assert.throws(() => approveDraft(draft, "private text", "threeLamps"));
});
