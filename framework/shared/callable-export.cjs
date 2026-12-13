const exportsOf = require("./exports.cjs");
const { typescriptFor } = require("./folders.cjs");

/** @type {typeof import("typescript")} */
const typescript = typescriptFor(__dirname);

/** @param {import("typescript").SourceFile} source @param {string} layer
 * @param {import("./types.ts").CreateDiagnostic} create
 */
const describe = (source, layer, create) => {
  const statement = source.statements.find(isDefault);

  const node =
    statement && typescript.isExportAssignment(statement)
      ? statement.expression
      : (statement ?? source.statements[0] ?? source);

  const name = { async: "read", state: "statechart" }[layer] ?? layer;

  return create(
    source,
    node,
    "framework/callable-export",
    layer === "render"
      ? "render is a reserved layer file and requires a callable default export."
      : `${name} requires a callable default export.`,
    "Default-export an arrow function, or rename this file if it is a helper.",
  );
};

/** @param {import("typescript").SourceFile} source @param {string} layer
 * @param {import("./types.ts").CreateDiagnostic} create
 * @param {import("./types.ts").Diagnostic[]} issues
 */
const check = (source, layer, create, issues) => {
  if (["async", "state"].includes(layer) && !source.statements.some(isDefault))
    return;

  if (
    ["acl", "activity", "async", "failure", "render", "state"].includes(
      layer,
    ) &&
    !exportsOf.readDefault(typescript, source)
  )
    issues.push(describe(source, layer, create));
};

/** @param {import("typescript").Statement} statement */
const isDefault = (statement) =>
  typescript.isExportAssignment(statement) ||
  exportsOf.hasModifier(
    typescript,
    statement,
    typescript.SyntaxKind.DefaultKeyword,
  ) ||
  (typescript.isExportDeclaration(statement) &&
    statement.exportClause &&
    typescript.isNamedExports(statement.exportClause) &&
    statement.exportClause.elements.some(isDefaultSpecifier));

const isDefaultSpecifier = (specifier) => specifier.name.text === "default";

module.exports = { check, describe, isDefault, isDefaultSpecifier, typescript };
