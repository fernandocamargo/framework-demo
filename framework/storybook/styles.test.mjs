import { JSDOM } from "jsdom";
import { transform } from "lightningcss";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import postcss from "postcss";
import ts from "typescript";

import folders from "#framework/shared/folders.cjs";

export const read = (file) => {
  const source = ts.createSourceFile(
    file,
    readFileSync(path.resolve(file), "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );

  const templates = [];
  collect(templates, source);
  assert.equal(templates.length, 1, file);

  return templates[0];
};

export const collect = (templates, node) => {
  if (
    ts.isTaggedTemplateExpression(node) &&
    ts.isNoSubstitutionTemplateLiteral(node.template)
  )
    templates.push(node.template.text);
  ts.forEachChild(node, collect.bind(undefined, templates));
};

export const scope = (folder, file) =>
  `${folders.selector(folder)} { ${read(file)} }`;

// The fixtures activate the existing 40rem breakpoint without launching a browser.
export const activate = (narrow, rule) => {
  if (rule.name !== "media") return;

  if (narrow && rule.params === "(max-width: 40rem)")
    rule.replaceWith(...rule.nodes);
  else rule.remove();
};

export const measure = (
  rules,
  markup,
  selector,
  properties,
  narrow = false,
) => {
  const sheet = postcss.parse(rules);
  sheet.walkAtRules(activate.bind(undefined, narrow));

  const compiled = transform({
    code: Buffer.from(sheet.toString()),
    filename: "fixture.css",
    targets: { chrome: 80 << 16 },
  });

  const document = new JSDOM(
    `<html style="font:15px/1.45 Arial; --serif: Georgia; --sans: Arial"><style>${compiled.code.toString()}</style><body>${markup}</body></html>`,
  );

  try {
    const element = document.window.document.querySelector(selector);
    assert.ok(element);
    const style = document.window.getComputedStyle(element);

    return Object.fromEntries(
      properties.map(readProperty.bind(undefined, style)),
    );
  } finally {
    document.window.close();
  }
};

export const readProperty = (style, property) => [
  property,
  style.getPropertyValue(property),
];

await test("order line quantity and total keep the original tabular digits", () => {
  const owner = "components/app/routes/orders/routes/:id";
  const line = `${owner}/components/line`;
  const markup = `<article class="${owner}"><article><ol><li class="${line}"><data>1</data><span>Product</span><span>$190.00</span></li></ol></article></article>`;
  const original = `${folders.selector(owner)} { data, li > :last-child { font-variant-numeric: tabular-nums; } }`;
  const current = scope(line, `src/${line}/style.ts`);

  for (const selector of ["data", "li > :last-child"])
    assert.deepEqual(
      measure(current, markup, selector, ["font-variant-numeric"]),
      measure(original, markup, selector, ["font-variant-numeric"]),
    );
});

await test("Broadsheet rows retain the narrow table typography and cell padding", () => {
  for (const child of ["quote", "trades/components/trade"]) {
    const owner = `components/app/routes/report/components/${child === "quote" ? "rates" : "trades"}`;
    const folder = `components/app/routes/report/components/${child}`;
    const table = child === "quote" ? "components/app/components/table" : null;
    const content = `<table><thead><tr><th>Currency</th></tr></thead><tbody><tr class="${folder}"><th>Currency</th><td>1.5400</td></tr></tbody></table>`;
    const markup = `<section class="${owner}">${table ? `<div class="${table}">${content}</div>` : content}</section>`;
    const parent = scope(owner, `src/${owner}/style/skins/broadsheet/index.ts`);

    const shared = table
      ? scope(table, `src/${table}/style/skins/broadsheet/index.ts`)
      : "";

    const current = `${parent}${shared}${scope(folder, `src/${folder}/style/skins/broadsheet/index.ts`)}`;

    assert.equal(
      measure(current, markup, "td", ["font-size"], true)["font-size"],
      "12px",
      child,
    );
    assert.equal(
      measure(current, markup, "td", ["padding-inline-start"], true)[
        "padding-inline-start"
      ],
      "3px",
      child,
    );
    assert.equal(
      measure(current, markup, "thead th", ["padding-inline-start"], true)[
        "padding-inline-start"
      ],
      "3px",
      child,
    );
  }
});

await test("Stock summary text does not inherit the figure or row numeric rules", () => {
  const folder = "components/app/routes/stock";
  const markup = `<article class="${folder}"><header><hgroup><p itemprop="abstract">701 units on the shelves, worth $69,895.00.</p></hgroup></header></article>`;

  const rules = [
    scope(folder, `src/${folder}/style.ts`),
    scope(folder, `src/${folder}/style/skins/default/index.ts`),
    scope(
      `${folder}/components/figure`,
      `src/${folder}/components/figure/style.ts`,
    ),
    scope(`${folder}/components/row`, `src/${folder}/components/row/style.ts`),
  ].join("\n");

  assert.deepEqual(
    measure(rules, markup, "p", ["font-variant-numeric", "font-size"]),
    { "font-size": "15px", "font-variant-numeric": "normal" },
  );
});
