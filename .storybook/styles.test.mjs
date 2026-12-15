import folders from "@everything-dies/death-by-a-thousand-cuts/folders";
import { JSDOM } from "jsdom";
import { transform } from "lightningcss";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import postcss from "postcss";
import ts from "typescript";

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

await test("Atelier report tables use compact tabular figures and tracked headers", () => {
  const table = "components/app/components/table";
  const trades = "components/app/routes/report/components/trades";

  for (const [wrapper, row] of [
    [table, "components/app/routes/report/components/quote"],
    [trades, `${trades}/components/trade`],
  ]) {
    const content = `<table><thead><tr><th>Currency</th></tr></thead><tbody><tr class="${row}"><td><data>1.5400</data></td></tr></tbody></table>`;
    const markup = `<section class="${wrapper}">${content}</section>`;

    const rules = [wrapper, row]
      .map((folder) =>
        scope(folder, `src/${folder}/style/skins/atelier/index.ts`),
      )
      .join("\n");

    assert.equal(
      measure(rules, markup, "td > data", ["font-size"])["font-size"],
      "12px",
      row,
    );
    assert.equal(
      measure(rules, markup, "thead th", ["letter-spacing"])["letter-spacing"],
      "0.88px",
      wrapper,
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
