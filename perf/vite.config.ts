import { RENDER } from "@everything-dies/death-by-a-thousand-cuts/plugin";
// Instrument the consumer functions themselves. The Profiler child exists only in this build.
import MagicString from "magic-string";
import path from "node:path";
import ts from "typescript";
import { mergeConfig } from "vite";
import type { Plugin } from "vite";

import base from "../vite.config.ts";

const components = path.resolve(import.meta.dirname, "../src/components");

export const countRenders = {
  enforce: "pre",
  name: "perf:count-renders",
  transform(code, id) {
    const [file = "", query] = id.split("?");
    const relative = path.relative(components, file);

    if (!query && /^(?!\.\.\/).*\/render(?:\/index)?\.[jt]sx$/.test(relative)) {
      const owner =
        "components/" + relative.replace(/\/render(?:\/index)?\.[jt]sx$/, "");

      const source = ts.createSourceFile(
        file,
        code,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      );

      const exported = source.statements.find(ts.isExportAssignment);

      // The enhanced component: render.tsx exports the component with its
      // boundaries, and keeps the consumer's render as `const FrameworkRender = memo_(Name)`. Count `Name`.
      const enhanced = source.statements
        .filter(ts.isVariableStatement)
        .flatMap((statement) => statement.declarationList.declarations)
        .find(
          (declaration) =>
            ts.isIdentifier(declaration.name) &&
            new RegExp(`^${RENDER}_*$`).test(declaration.name.text) &&
            declaration.initializer !== undefined &&
            ts.isCallExpression(declaration.initializer) &&
            declaration.initializer.arguments[0] !== undefined &&
            ts.isIdentifier(declaration.initializer.arguments[0]) &&
            declaration.initializer.arguments[0].text.startsWith(
              `Framework_${owner.replaceAll(/[^\w$]/g, "_")}_render_`,
            ),
        );

      // The framework's render transform runs first. It binds the render to the folder's name and
      // exports it memoized, `const Name = (props) => …; export default memo_(Name);`. Without it,
      // the render is exported as it is. Find the function behind the export.
      const called =
        !enhanced &&
        exported &&
        ts.isCallExpression(exported.expression) &&
        exported.expression.arguments[0]
          ? exported.expression.arguments[0]
          : undefined;

      const reference =
        enhanced?.initializer && ts.isCallExpression(enhanced.initializer)
          ? enhanced.initializer.arguments[0]
          : (called ?? exported?.expression);

      const declared =
        reference && ts.isIdentifier(reference)
          ? source.statements
              .filter(ts.isVariableStatement)
              .flatMap((statement) => statement.declarationList.declarations)
              .find(
                (declaration) =>
                  ts.isIdentifier(declaration.name) &&
                  declaration.name.text === reference.text,
              )
          : undefined;

      const initializer = declared?.initializer;

      const unwrapped =
        initializer &&
        ts.isCallExpression(initializer) &&
        initializer.arguments[0]
          ? initializer.arguments[0]
          : initializer;

      const render = declared ? unwrapped : reference;

      if (
        (!exported && !enhanced) ||
        !render ||
        (!ts.isArrowFunction(render) && !ts.isFunctionExpression(render))
      )
        throw new Error(
          `perf: expected a default render function in ${relative}`,
        );

      const edits = new MagicString(code);
      const label = JSON.stringify(owner);
      const remember = `const __call = globalThis.__renderCall?.(${label});`;
      const observe = `__profileElement(__Profiler, { id: ${label}, onRender: () => globalThis.__kept?.(__call) }, `;
      edits.prepend(
        'import { createElement as __profileElement, Profiler as __Profiler } from "react";\n',
      );

      // An export that is a name is marked through it; any other becomes a binding first.
      const bound = declared && !called;

      if (!bound && !enhanced && exported)
        edits.overwrite(
          exported.getStart(source),
          called
            ? exported.expression.getStart(source)
            : render.getStart(source),
          "const __ConsumerRender = ",
        );

      if (ts.isBlock(render.body)) {
        const first = render.body.statements.find(
          (statement) =>
            !(
              ts.isExpressionStatement(statement) &&
              ts.isStringLiteral(statement.expression)
            ),
        );

        edits.appendLeft(
          first?.getStart(source) ?? render.body.end - 1,
          `\n${remember}\n`,
        );

        const visit = (node: ts.Node) => {
          if (ts.isFunctionLike(node)) return;

          if (ts.isReturnStatement(node) && node.expression) {
            edits.appendLeft(node.expression.getStart(source), observe);
            edits.appendLeft(node.expression.end, ")");
          }

          node.forEachChild(visit);
        };

        render.body.forEachChild(visit);
      } else {
        edits.appendLeft(
          render.body.getStart(source),
          `{\n${remember}\nreturn ${observe}`,
        );
        edits.appendLeft(render.body.end, ");\n}");
      }

      const name = enhanced
        ? enhanced.name.getText(source)
        : bound && exported
          ? exported.expression.getText(source)
          : "__ConsumerRender";

      // React names a simple memo fiber after the wrapped function, so both carry the label.
      const marks = `${name}.displayName = ${label};\n${name}.__frameworkRender = true;\nif (${name}.type) {\n${name}.type.displayName = ${label};\n${name}.type.__frameworkRender = true;\n}\n`;

      if (enhanced) edits.appendLeft(enhanced.parent.parent.end, `\n${marks}`);
      else if (bound && exported)
        edits.appendLeft(exported.getStart(source), marks);
      else if (exported)
        edits.appendLeft(
          exported.end,
          `\n${marks}export default __ConsumerRender;\n`,
        );

      return {
        code: edits.toString(),
        map: edits.generateMap({ hires: true, source: id }),
      };
    }

    return null;
  },
} satisfies Plugin;

export default mergeConfig(base, {
  base: "/",
  build: {
    emptyOutDir: true,
    minify: false,
    outDir: path.resolve(import.meta.dirname, "dist"),
  },
  // The API on the same origin, as e2e builds it, so one set of fixtures answers both.
  define: {
    "import.meta.env.VITE_API_URL": JSON.stringify("/api"),
  },
  plugins: [countRenders],
  resolve: {
    alias: [
      { find: /^react-dom\/client$/, replacement: "react-dom/profiling" },
    ],
  },
});
