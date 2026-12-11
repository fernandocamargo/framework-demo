import type MagicString from "magic-string";
import type { ESTree } from "vite";
import { Visitor } from "vite";

export const TIGHT_AROUND = new Set(["{", "}", ";", ",", ">", "~"]);

export const TIGHT_AFTER = new Set(["{", "}", ";", ",", ">", "~", ":"]);

export const isSpace = (character: string) =>
  character === " " ||
  character === "\n" ||
  character === "\r" ||
  character === "\t" ||
  character === "\f";

export const skipComment = (raw: string, start: number) => {
  const close = raw.indexOf("*/", start + 2);

  return close === -1 ? raw.length : close + 2;
};

export const copyQuoted = (raw: string, start: number) => {
  const quote = raw[start];
  let index = start + 1;

  while (index < raw.length) {
    const character = raw[index];

    if (character === "\\") {
      index += 2;
      continue;
    }

    if (character === quote) return index + 1;

    index += 1;
  }

  return raw.length;
};

export const isUnquotedUrlStart = (output: string, character: string) =>
  character === "(" && /(?:^|[^a-zA-Z0-9_-])url$/i.test(output);

export const copyUnquotedUrl = (raw: string, start: number) => {
  let index = start;

  while (index < raw.length && isSpace(raw[index] ?? "")) index += 1;

  const first = raw[index];

  if (first === '"' || first === "'") return -1;

  while (index < raw.length) {
    const character = raw[index];

    if (character === "\\") {
      index += 2;
      continue;
    }

    if (character === ")") return index + 1;

    index += 1;
  }

  return raw.length;
};

export const minifyQuasi = (raw: string, isFirst: boolean, isLast: boolean) => {
  let output = "";
  let index = 0;
  let pendingSpace = false;

  while (index < raw.length) {
    const character = raw[index] ?? "";

    if (isSpace(character)) {
      pendingSpace = true;
      index += 1;
      continue;
    }

    if (character === "/" && raw[index + 1] === "*") {
      pendingSpace = true;
      index = skipComment(raw, index);
      continue;
    }

    if (character === '"' || character === "'") {
      const previous = output.at(-1) ?? "";

      if (pendingSpace) {
        if (output.length > 0 && !TIGHT_AFTER.has(previous)) output += " ";
        else if (output.length === 0 && !isFirst) output += " ";
      }

      pendingSpace = false;
      const end = copyQuoted(raw, index);
      output += raw.slice(index, end);
      index = end;
      continue;
    }

    if (character === "}" && output.endsWith(";")) output = output.slice(0, -1);

    const previous = output.at(-1) ?? "";

    if (pendingSpace) {
      const keepEmptyPropertySpace =
        previous === ":" && (character === ";" || character === "}");

      if (keepEmptyPropertySpace) output += " ";
      else if (output.length === 0) {
        if (!isFirst && !TIGHT_AROUND.has(character)) output += " ";
      } else if (!TIGHT_AFTER.has(previous) && !TIGHT_AROUND.has(character)) {
        output += " ";
      }
    }

    pendingSpace = false;

    if (isUnquotedUrlStart(output, character)) {
      const urlEnd = copyUnquotedUrl(raw, index + 1);

      if (urlEnd !== -1) {
        const closed = raw[urlEnd - 1] === ")";
        const inner = raw.slice(index + 1, closed ? urlEnd - 1 : urlEnd).trim();
        output += `(${inner}${closed ? ")" : ""}`;
        index = urlEnd;
        continue;
      }
    }

    output += character;
    index += 1;
  }

  if (pendingSpace && !isLast) {
    const previous = output.at(-1) ?? "";

    if (output.length === 0) {
      if (!isFirst) output = " ";
    } else if (!TIGHT_AFTER.has(previous) && previous !== "(") {
      output += " ";
    }
  }

  return output;
};

export const readImportedName = (
  specifier: ESTree.ImportDeclarationSpecifier,
) => {
  if (specifier.type !== "ImportSpecifier") return undefined;

  const imported =
    specifier.imported.type === "Identifier"
      ? specifier.imported.name
      : String(specifier.imported.value);

  return imported === "css" ? specifier.local.name : undefined;
};

export const findCssTagName = (ast: ESTree.Program) => {
  for (const statement of ast.body) {
    if (
      statement.type !== "ImportDeclaration" ||
      statement.source.value !== "framework"
    )
      continue;

    for (const specifier of statement.specifiers) {
      const local = readImportedName(specifier);

      if (local) return local;
    }
  }

  return undefined;
};

export const innerSpan = (code: string, quasi: ESTree.TemplateElement) => {
  const start =
    code[quasi.start] === "`" || code[quasi.start] === "}"
      ? quasi.start + 1
      : quasi.start;

  const end = quasi.tail
    ? code[quasi.end - 1] === "`"
      ? quasi.end - 1
      : quasi.end
    : code.slice(quasi.end - 2, quasi.end) === "${"
      ? quasi.end - 2
      : quasi.end;

  return { end, start };
};

export const minifyTemplate = (
  tagName: string,
  code: string,
  edits: MagicString,
  node: ESTree.TaggedTemplateExpression,
) => {
  if (node.tag.type !== "Identifier" || node.tag.name !== tagName) return;

  const { quasis } = node.quasi;

  for (const [position, quasi] of quasis.entries()) {
    const { end, start } = innerSpan(code, quasi);
    const raw = quasi.value.raw;

    if (code.slice(start, end) !== raw) continue;

    const minified = minifyQuasi(raw, position === 0, quasi.tail);

    if (minified !== raw) edits.overwrite(start, end, minified);
  }
};

export const minifyCssTemplates = (
  ast: ESTree.Program,
  code: string,
  edits: MagicString,
) => {
  const tagName = findCssTagName(ast);

  if (!tagName) return;

  new Visitor({
    TaggedTemplateExpression: minifyTemplate.bind(
      undefined,
      tagName,
      code,
      edits,
    ),
  }).visit(ast);
};
