import MagicString from "magic-string";
import assert from "node:assert/strict";
import test from "node:test";
import { parseAst } from "vite";

import { minifyCssTemplates, minifyQuasi } from "./css.ts";

export const verifyQuasiMinification = () => {
  assert.equal(
    minifyQuasi(
      "\n  & {\n    /* comment */\n    color: red;\n    margin: 0 auto;\n    width: calc(100% - 2 * var(--gutter));\n    --empty: ;\n    --chevron: url(\"data:image/svg+xml,%3Csvg width='12' height='12'%3E%3C/svg%3E\");\n  }\n  div :is(.a, .b) > span {\n    content: \" · \";\n  }\n",
      true,
      true,
    ),
    "&{color:red;margin:0 auto;width:calc(100% - 2 * var(--gutter));--empty: ;--chevron:url(\"data:image/svg+xml,%3Csvg width='12' height='12'%3E%3C/svg%3E\")}div :is(.a,.b)>span{content:\" · \"}",
  );

  assert.equal(minifyQuasi("\n  ", true, false), "");
  assert.equal(
    minifyQuasi("\n  & { color: blue; }\n", false, true),
    " &{color:blue}",
  );
  assert.equal(minifyQuasi(" ", false, false), " ");
  assert.equal(minifyQuasi(" > a", false, true), ">a");
  assert.equal(minifyQuasi(":hover", false, true), ":hover");
  assert.equal(minifyQuasi(" :is(button, a)", false, true), " :is(button,a)");
};

export const verifyTemplateTransform = () => {
  const code = [
    'import { css } from "framework";',
    "export default (base: () => string) => css`",
    "  ${base()}",
    "  & {",
    "    /* dark token */",
    "    color-scheme: dark;",
    "  }",
    "`;",
  ].join("\n");

  const ast = parseAst(code, { lang: "ts" }, "dark.ts");
  const edits = new MagicString(code);
  minifyCssTemplates(ast, code, edits);

  assert.equal(
    edits.toString(),
    'import { css } from "framework";\nexport default (base: () => string) => css`${base()} &{color-scheme:dark}`;',
  );
};

await test(
  "minifyQuasi preserves CSS semantics across comments, calc, strings, and interpolations",
  verifyQuasiMinification,
);

await test(
  "minifyCssTemplates minifies framework css tagged templates in place",
  verifyTemplateTransform,
);
