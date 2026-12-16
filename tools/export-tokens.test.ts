import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import {
  createTokens,
  extractProperties,
  writeTokens,
} from "./export-tokens.ts";

const SKINS = ["default", "saas", "atelier", "monolith"];

const readSource = (skin: string) =>
  readFileSync(
    new URL(
      `../src/components/root/style/skins/${skin}/index.ts`,
      import.meta.url,
    ),
    "utf8",
  );

for (const skin of SKINS) {
  void test(`exports typed tokens from the ${skin} skin`, () => {
    const source = readSource(skin);
    const { dark, light } = extractProperties(source);
    const tokens = createTokens(skin, source);
    const background = skin === "default" ? "paper" : "bg";

    assert.ok(tokens.$description.startsWith("Stockroom "));
    assert.ok(light.local.has("accent"));
    assert.notEqual(light.local.get(background), dark.local.get(background));
    assert.equal(tokens.light[background]?.$type, "color");
    assert.equal(tokens.dark[background]?.$type, "color");
    assert.notDeepEqual(
      tokens.light[background]?.$value,
      tokens.dark[background]?.$value,
    );
    assert.equal(tokens.light.placeholder?.$type, "color");
    assert.equal(tokens.light.shadow?.$type, "shadow");
    assert.equal(tokens.typography.sans?.$type, "fontFamily");
    assert.ok(Array.isArray(tokens.typography.sans?.$value));
    assert.equal(tokens.typography["weight-panel"]?.$type, "number");
    assert.deepEqual(tokens.dimension["space-4"], {
      $type: "dimension",
      $value: { unit: "px", value: 16 },
    });
    assert.equal(tokens.motion.touch?.$type, "duration");
    assert.equal(tokens.motion["ease-arrive"]?.$type, "cubicBezier");
    assert.ok(tokens.$extensions.stockroom.css.light["interim-gradient"]);
  });
}

void test("keeps stylesheet scopes, mode overrides, and valid token aliases", () => {
  const source = `export default () => css\`
    :root:has(&) {
      --root-color: #000;
      --paper: var(--root-color);
      --touch: 40ms;
    }
    :root:has(&[data-mode="dark"]) {
      --root-color: #fff;
      --touch: 60ms;
    }
    & {
      --root-color: #f00;
      --accent: var(--paper);
      --border: rgb(0 0 0 / 50%);
      --link: var(--accent);
      --radius: 0;
      --motion-enter: 220ms cubic-bezier(0.22, 1, 0.36, 1);
      --a: var(--b);
      --b: var(--a);
      --fallback: var(--missing, 5px);
      div { --nested: 2; }
    }
    &[data-mode="dark"] { --border: #777; }
    @media (pointer: fine) { & { --radius: 9px; } }
  \`;`;

  const tokens = createTokens("fixture", source);

  assert.deepEqual(tokens.light.paper?.$value, {
    alpha: 1,
    colorSpace: "srgb",
    components: [0, 0, 0],
  });
  assert.deepEqual(tokens.dark.paper?.$value, {
    alpha: 1,
    colorSpace: "srgb",
    components: [1, 1, 1],
  });
  assert.notDeepEqual(tokens.light.border, tokens.dark.border);
  assert.equal(tokens.light.accent?.$value, "{light.paper}");
  assert.equal(tokens.dark.accent?.$value, "{dark.paper}");
  assert.deepEqual(tokens.dimension.radius?.$value, { unit: "px", value: 0 });
  assert.deepEqual(tokens.dimension.fallback?.$value, { unit: "px", value: 5 });
  assert.deepEqual(tokens.motion["motion-enter-duration"]?.$value, {
    unit: "ms",
    value: 220,
  });
  assert.deepEqual(
    tokens.motion["motion-enter-easing"]?.$value,
    [0.22, 1, 0.36, 1],
  );
  assert.deepEqual(tokens.light.touch?.$value, { unit: "ms", value: 40 });
  assert.deepEqual(tokens.dark.touch?.$value, { unit: "ms", value: 60 });
  assert.equal(tokens.light.nested, undefined);
  assert.equal(tokens.light.a, undefined);
  assert.match(
    tokens.$extensions.stockroom.css.light.a ?? "",
    /var\(--[ab]\)/u,
  );
});

void test("writes a complete, relative index and four skin files into a temporary directory", () => {
  const directory = mkdtempSync(join(tmpdir(), "stockroom-tokens-"));

  try {
    const skins = writeTokens(directory);

    const index: unknown = JSON.parse(
      readFileSync(join(directory, "index.json"), "utf8"),
    );

    assert.deepEqual(index, { skins });
    assert.deepEqual(
      skins.map(({ skin }) => skin),
      SKINS,
    );
    assert.equal(readdirSync(directory).length, SKINS.length + 1);

    for (const { file, skin, tokenCount } of skins) {
      assert.equal(file, `${skin}.tokens.json`);
      assert.ok(tokenCount > 100);

      const persisted: unknown = JSON.parse(
        readFileSync(join(directory, file), "utf8"),
      );

      const expected = createTokens(skin, readSource(skin));

      assert.deepEqual(persisted, expected);
      assert.equal(
        tokenCount,
        [
          expected.light,
          expected.dark,
          expected.typography,
          expected.dimension,
          expected.motion,
        ].flatMap(Object.keys).length,
      );
    }
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});
