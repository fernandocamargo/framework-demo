import MagicString from "magic-string";
import { readFileSync } from "node:fs";
import ts from "typescript";

export const unwrapExpression = (expression: ts.Expression): ts.Expression =>
  ts.isParenthesizedExpression(expression) ||
  ts.isAsExpression(expression) ||
  ts.isSatisfiesExpression(expression)
    ? unwrapExpression(expression.expression)
    : expression;

export const readPropertyName = (
  name: ts.PropertyName | undefined,
): null | string => {
  if (!name) return null;

  if (ts.isIdentifier(name) || ts.isStringLiteral(name)) return name.text;

  return null;
};

export const isDefaultKeyword = (modifier: ts.ModifierLike) =>
  modifier.kind === ts.SyntaxKind.DefaultKeyword;

export const hasDefaultModifier = (statement: ts.Statement) =>
  ts.canHaveModifiers(statement) &&
  Boolean(ts.getModifiers(statement)?.some(isDefaultKeyword));

export const findDeclaredFunction = (
  source: ts.SourceFile,
  name: string,
): null | ts.FunctionLikeDeclaration => {
  for (const statement of source.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name?.text === name)
      return statement;

    if (!ts.isVariableStatement(statement)) continue;

    for (const declaration of statement.declarationList.declarations) {
      if (
        !ts.isIdentifier(declaration.name) ||
        declaration.name.text !== name ||
        !declaration.initializer
      )
        continue;

      const value = unwrapExpression(declaration.initializer);

      if (ts.isArrowFunction(value) || ts.isFunctionExpression(value))
        return value;
    }
  }

  return null;
};

export const findDefaultFunction = (
  source: ts.SourceFile,
): null | ts.FunctionLikeDeclaration => {
  for (const statement of source.statements) {
    if (ts.isFunctionDeclaration(statement) && hasDefaultModifier(statement))
      return statement;

    if (!ts.isExportAssignment(statement) || statement.isExportEquals) continue;

    const value = unwrapExpression(statement.expression);

    if (ts.isArrowFunction(value) || ts.isFunctionExpression(value))
      return value;

    if (ts.isIdentifier(value)) return findDeclaredFunction(source, value.text);
  }

  return null;
};

export const readBindingKey = (element: ts.BindingElement): null | string => {
  if (element.dotDotDotToken) return null;

  if (element.propertyName) return readPropertyName(element.propertyName);

  return ts.isIdentifier(element.name) ? element.name.text : null;
};

/** Returns the top-level `i18n` keys destructured by an error layer, or `null` when opaque. */
export const readErrorI18nKeys = (file: string): null | string[] => {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );

  const fn = findDefaultFunction(source);
  const first = fn?.parameters[0]?.name;

  if (!first || !ts.isObjectBindingPattern(first)) return null;

  if (first.elements.some(isRestBinding)) return null;

  const i18nBinding = first.elements.find(isI18nBinding);

  if (!i18nBinding) return [];

  if (!ts.isObjectBindingPattern(i18nBinding.name)) return null;

  const keys = new Set<string>();

  for (const element of i18nBinding.name.elements) {
    const key = readBindingKey(element);

    if (!key) return null;

    keys.add(key);
  }

  return [...keys].sort();
};

export const isRestBinding = (element: ts.BindingElement) =>
  Boolean(element.dotDotDotToken);

export const isI18nBinding = (element: ts.BindingElement) =>
  readBindingKey(element) === "i18n";

export const readObjectPropertyKey = (
  property: ts.ObjectLiteralElementLike,
): null | string => {
  if (
    ts.isPropertyAssignment(property) ||
    ts.isShorthandPropertyAssignment(property) ||
    ts.isMethodDeclaration(property)
  )
    return readPropertyName(property.name);

  return null;
};

/** Prunes a default-exported i18n object literal down to `keys`, or returns `null` if unsafe. */
export const pruneI18nSource = (
  code: string,
  file: string,
  keys: readonly string[],
): null | { code: string; pruned: boolean } => {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);
  const exported = source.statements.find(isDefaultExportAssignment);

  if (!exported) return null;

  const object = unwrapExpression(exported.expression);

  if (!ts.isObjectLiteralExpression(object)) return null;

  const wanted = new Set(keys);
  const kept: string[] = [];
  const found = new Set<string>();

  for (const property of object.properties) {
    const key = readObjectPropertyKey(property);

    if (!key) return null;

    if (wanted.has(key)) {
      found.add(key);
      kept.push(code.slice(property.getStart(source), property.getEnd()));
    }
  }

  if (found.size !== wanted.size) return null;

  if (kept.length === object.properties.length) return { code, pruned: false };

  const edits = new MagicString(code);
  edits.overwrite(
    object.getStart(source),
    object.getEnd(),
    `{\n${kept.join(",\n")}\n}`,
  );

  return { code: edits.toString(), pruned: true };
};

export const isDefaultExportAssignment = (
  statement: ts.Statement,
): statement is ts.ExportAssignment =>
  ts.isExportAssignment(statement) && !statement.isExportEquals;

export const matchesKey = (className: string, entryKey: string, key: string) =>
  entryKey === `${className}/${key}` ||
  entryKey.startsWith(`${className}/${key}/`);

export const matchesKeyPrefix = (
  className: string,
  keys: readonly string[],
  [entryKey]: [string, string],
) => keys.some(matchesKey.bind(undefined, className, entryKey));

export const parseScopedKeys = (
  query: string | undefined,
  prefix: string,
): null | string[] => {
  if (!query || !query.startsWith(prefix)) return null;

  const keys = query.slice(prefix.length).split(",").filter(Boolean);

  return keys.length ? keys : null;
};
