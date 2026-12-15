import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import dba1000c from "../packages/dba1000c/package.json" with { type: "json" };
import dbatc from "../packages/dbatc/package.json" with { type: "json" };
import canonical from "../packages/death-by-a-thousand-cuts/package.json" with { type: "json" };

const packages = path.resolve(import.meta.dirname, "../packages");
const scope = "@everything-dies/";

const subpaths = [
  ".",
  "./ui",
  "./session",
  "./flags",
  "./testing",
  "./plugin",
  "./typescript",
  "./storybook",
  "./microdata",
  "./eslint",
  "./oxlint",
];

for (const [directory, manifest] of [
  ["death-by-a-thousand-cuts", canonical],
  ["dbatc", dbatc],
  ["dba1000c", dba1000c],
] as const) {
  const cwd = path.join(packages, directory);

  await test(`${manifest.name} has matching metadata and a clean pack list`, () => {
    assert.equal(manifest.name, scope + directory);
    assert.equal(manifest.version, canonical.version);
    assert.deepEqual(manifest.publishConfig, { access: "public" });
    assert.deepEqual(
      Object.keys(manifest.exports).sort(),
      [...subpaths].sort(),
    );
    assert.deepEqual(manifest.exports, canonical.exports);
    assert.deepEqual(manifest.bin, canonical.bin);

    if (directory !== "death-by-a-thousand-cuts") {
      assert.deepEqual(manifest.dependencies, {
        [canonical.name]: canonical.version,
      });

      for (const [subpath, target] of Object.entries(manifest.exports)) {
        const specifier = canonical.name + subpath.slice(1);
        const shim = readFileSync(path.join(cwd, target), "utf8");

        assert.ok(shim.includes(JSON.stringify(specifier)), target);
      }
    }

    const targets = [
      ...Object.values(manifest.exports),
      ...Object.values(manifest.bin),
    ];

    for (const target of targets)
      assert.ok(existsSync(path.join(cwd, target)), target);

    const readme = readFileSync(path.join(cwd, "readme.md"), "utf8");

    assert.match(
      readme,
      /https:\/\/en\.wikipedia\.org\/wiki\/Creeping_normality/,
    );
    assert.match(
      readme,
      /Leng Tch'e.*https:\/\/en\.wikipedia\.org\/wiki\/Leng_Tch%27e_\(album\)/,
    );

    const output = execFileSync(
      "npm",
      ["pack", "--dry-run", "--json", "--silent"],
      {
        cwd,
        encoding: "utf8",
      },
    );

    const [pack]: readonly { files: readonly { path: string }[] }[] =
      JSON.parse(output);

    assert.ok(pack);
    const files = pack.files.map((file) => file.path).sort();

    const expected = [
      "license",
      "package.json",
      "readme.md",
      ...new Set(targets.map((target) => target.slice(2))),
      ...Object.values(manifest.exports).map((target) =>
        target.slice(2).replace(/\.(c?)js$/, ".d.$1ts"),
      ),
    ];

    if (directory === "death-by-a-thousand-cuts") {
      assert.ok(files.includes("src/dist/framework/runtime/index.ts"));
      assert.ok(files.includes("src/dist/framework/plugin/index.js"));
      assert.ok(files.includes("src/dist/framework/cli/index.js"));
      assert.ok(
        files.includes("src/dist/oxlint/vendor/eslint-stylistic/license"),
      );
    }

    assert.deepEqual(
      files.filter((file) => !file.startsWith("src/dist/")),
      expected.sort(),
    );

    for (const file of files) {
      assert.equal(file, file.toLowerCase());
      assert.doesNotMatch(
        file,
        /(?:^|\/)(?:__tests__|fixtures|node_modules)\/|\.(?:test|spec|stories)\./,
      );
    }

    if (directory !== "death-by-a-thousand-cuts")
      assert.equal(files.length, expected.length);
  });
}
