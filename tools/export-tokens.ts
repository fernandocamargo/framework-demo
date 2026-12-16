/// <reference types="node" />

import { transform } from "lightningcss";
import type { CssColor, Declaration, Length } from "lightningcss";
import { Buffer } from "node:buffer";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { list, parse } from "postcss";

import SKINS from "../src/store/slices/settings/style/skin/options.ts";

const ROOT_SKINS = fileURLToPath(
  new URL("../src/components/root/style/skins/", import.meta.url),
);

const OUTPUT = fileURLToPath(new URL("../public/tokens/", import.meta.url));
const NUMBER = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u;
const REFERENCE = /^var\(\s*--([\w-]+)\s*\)$/u;

export const extractProperties = (source: string) => {
  // shortcut: the skins use literal templates, parse TypeScript if they start composing CSS.
  const css = /\bcss`([^`]+)`/u.exec(source)?.[1];

  if (!css) throw new Error("Expected a root skin CSS template");

  const sets = {
    "&": new Map<string, string>(),
    '&[data-mode="dark"]': new Map<string, string>(),
    ":root:has(&)": new Map<string, string>(),
    ':root:has(&[data-mode="dark"])': new Map<string, string>(),
  };

  const { nodes } = parse(css);

  for (const [selector, properties] of Object.entries(sets)) {
    for (const rule of nodes) {
      if (rule.type !== "rule" || rule.selector !== selector) continue;

      for (const node of rule.nodes)
        if (node.type === "decl" && node.prop.startsWith("--"))
          properties.set(node.prop.slice(2), node.value.trim());
    }
  }

  const root = sets[":root:has(&)"];
  const light = sets["&"];

  return {
    dark: {
      local: new Map([...light, ...sets['&[data-mode="dark"]']]),
      root: new Map([...root, ...sets[':root:has(&[data-mode="dark"])']]),
    },
    light: { local: light, root },
  };
};

const resolveValue = (
  value: string,
  properties: ReadonlyMap<string, string>,
  visited: readonly string[] = [],
): string => {
  const substitute = (reference: string, name: string, fallback?: string) => {
    const source = properties.get(name);

    if (visited.includes(name)) return reference;

    if (source !== undefined)
      return resolveValue(source, properties, [...visited, name]);

    return fallback?.trim() ?? reference;
  };

  return value.replaceAll(
    /var\(\s*--([\w-]+)\s*(?:,\s*([^()]*))?\)/gu,
    substitute,
  );
};

const declaration = (property: string, value: string) => {
  const declarations: Declaration[] = [];

  const store = (entry: Declaration) => {
    declarations.push(entry);
  };

  transform({
    code: Buffer.from(`a { ${property}: ${value}; }`),
    filename: "token.css",
    visitor: { Declaration: store },
  });

  return declarations[0];
};

const isColor = (color: CssColor): color is Exclude<CssColor, string> =>
  typeof color !== "string";

const colorValue = (color: CssColor) => {
  if (!isColor(color)) return;

  if (color.type === "rgb") {
    const { alpha, b, g, r } = color;

    return {
      alpha,
      colorSpace: "srgb",
      components: [r / 255, g / 255, b / 255],
    };
  }

  if (color.type === "oklch") {
    const { alpha, c, h, l } = color;

    return { alpha, colorSpace: "oklch", components: [l, c, h] };
  }
};

const lengthValue = (length: Length) => {
  if (length.type !== "value") return;
  const { unit, value } = length.value;

  if (unit === "px" || unit === "rem") return { unit, value };
};

const shadowValue = (value: string) => {
  if (value === "none") return [];
  const entry = declaration("box-shadow", value);

  if (entry?.property !== "box-shadow") return;

  const layers = [];

  for (const shadow of entry.value) {
    const color = colorValue(shadow.color);
    const offsetX = lengthValue(shadow.xOffset);
    const offsetY = lengthValue(shadow.yOffset);
    const blur = lengthValue(shadow.blur);
    const spread = lengthValue(shadow.spread);

    if (!color || !offsetX || !offsetY || !blur || !spread) return;
    layers.push({ blur, color, inset: shadow.inset, offsetX, offsetY, spread });
  }

  return layers;
};

const fontName = (name: string) => name.replaceAll(/^["']|["']$/gu, "");

const convertToken = (name: string, value: string) => {
  if (value.includes("var(")) return;

  if (/^(?:#|rgb\(|oklch\(|color-mix\(|transparent$)/u.test(value)) {
    const entry = declaration("color", value);

    if (entry?.property === "color") {
      const color = colorValue(entry.value);

      if (color) return { $type: "color", $value: color };
    }
  }

  if (
    /^(?:shadow(?:-card)?|interim-shadow|lift(?:-small)?|ring)$/u.test(name)
  ) {
    const shadow = shadowValue(value);

    if (shadow) return { $type: "shadow", $value: shadow };
  }

  if (/^(?:sans|heading|mono)$/u.test(name))
    return { $type: "fontFamily", $value: list.comma(value).map(fontName) };

  const match = /^(-?(?:\d*\.)?\d+)(px|rem|ms|s)$/u.exec(value);
  const amount = match?.[1];
  const unit = match?.[2];

  if (amount && unit) {
    const type = unit === "ms" || unit === "s" ? "duration" : "dimension";

    return { $type: type, $value: { unit, value: Number(amount) } };
  }

  if (value === "0" && name.includes("radius"))
    return { $type: "dimension", $value: { unit: "px", value: 0 } };

  const curve = /^cubic-bezier\(([^)]+)\)$/u.exec(value)?.[1];

  if (curve) {
    const points = list.comma(curve);

    if (points.length === 4 && points.every(NUMBER.test.bind(NUMBER))) {
      const [x1, , x2] = points.map(Number);

      if (
        x1 !== undefined &&
        x2 !== undefined &&
        x1 >= 0 &&
        x1 <= 1 &&
        x2 >= 0 &&
        x2 <= 1
      )
        return { $type: "cubicBezier", $value: points.map(Number) };
    }
  }

  if (NUMBER.test(value)) return { $type: "number", $value: Number(value) };
};

const category = (name: string, type: string) => {
  if (type === "fontFamily" || /^(?:type-|weight-|tracking-|lh$)/u.test(name))
    return "typography";

  if (type === "dimension") return "dimension";

  if (type === "duration" || type === "cubicBezier") return "motion";

  return "light";
};

const resolveMode = ({
  local,
  root,
}: ReturnType<typeof extractProperties>["light"]) => {
  const rootValues = new Map<string, string>();

  for (const [name, value] of root)
    rootValues.set(name, resolveValue(value, root));

  const properties = new Map([...rootValues, ...local]);
  const values = new Map<string, string>(rootValues);

  for (const [name, value] of local)
    values.set(name, resolveValue(value, properties));

  return values;
};

const convertMode = (values: ReadonlyMap<string, string>) => {
  const tokens = new Map<
    string,
    NonNullable<ReturnType<typeof convertToken>>
  >();

  const css = new Map<string, string>();

  for (const [name, value] of values) {
    const token = convertToken(name, value);

    if (token) {
      tokens.set(name, token);
      continue;
    }

    const [, time, curve] = /^(\S+)\s+(cubic-bezier\(.+\))$/u.exec(value) ?? [];

    if (name.startsWith("motion-") && time && curve) {
      const duration = convertToken(name, time);
      const easing = convertToken(name, curve);

      if (duration && easing) {
        tokens.set(`${name}-duration`, duration);
        tokens.set(`${name}-easing`, easing);
        continue;
      }
    }

    css.set(name, value);
  }

  return { css: Object.fromEntries(css), tokens };
};

export const createTokens = (skin: string, source: string) => {
  const properties = extractProperties(source);
  const light = convertMode(resolveMode(properties.light));
  const dark = convertMode(resolveMode(properties.dark));

  const groups = {
    dark: new Map<string, { $type: string; $value: unknown }>(),
    dimension: new Map<string, { $type: string; $value: unknown }>(),
    light: new Map<string, { $type: string; $value: unknown }>(),
    motion: new Map<string, { $type: string; $value: unknown }>(),
    typography: new Map<string, { $type: string; $value: unknown }>(),
  };

  for (const [name, token] of light.tokens) {
    const group = category(name, token.$type);

    const shared =
      group !== "light" &&
      JSON.stringify(token) === JSON.stringify(dark.tokens.get(name));

    groups[shared ? group : "light"].set(name, token);
  }

  for (const [name, token] of dark.tokens) {
    if (groups.light.has(name) || !light.tokens.has(name))
      groups.dark.set(name, token);
  }

  for (const [group, tokens] of Object.entries(groups)) {
    const mode = group === "dark" ? properties.dark : properties.light;

    for (const [name, token] of tokens) {
      const source = mode.local.get(name) ?? mode.root.get(name);
      const reference = source && REFERENCE.exec(source)?.[1];
      const target = reference ? tokens.get(reference) : undefined;

      if (
        reference &&
        target &&
        JSON.stringify(token) === JSON.stringify(target)
      )
        tokens.set(name, {
          $type: token.$type,
          $value: `{${group}.${reference}}`,
        });
    }
  }

  return {
    $description: `Stockroom ${skin} skin`,
    $extensions: { stockroom: { css: { dark: dark.css, light: light.css } } },
    dark: Object.fromEntries(groups.dark),
    dimension: Object.fromEntries(groups.dimension),
    light: Object.fromEntries(groups.light),
    motion: Object.fromEntries(groups.motion),
    typography: Object.fromEntries(groups.typography),
  };
};

export const writeTokens = (output = OUTPUT) => {
  const index = [];
  mkdirSync(output, { recursive: true });

  for (const skin of SKINS) {
    const source = readFileSync(join(ROOT_SKINS, skin, "index.ts"), "utf8");
    const tokens = createTokens(skin, source);

    const tokenCount =
      Object.keys(tokens.light).length +
      Object.keys(tokens.dark).length +
      Object.keys(tokens.typography).length +
      Object.keys(tokens.dimension).length +
      Object.keys(tokens.motion).length;

    const file = `${skin}.tokens.json`;
    writeFileSync(join(output, file), `${JSON.stringify(tokens, null, 2)}\n`);
    index.push({ file, skin, tokenCount });
  }

  writeFileSync(
    join(output, "index.json"),
    `${JSON.stringify({ skins: index }, null, 2)}\n`,
  );

  return index;
};

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  writeTokens(process.argv[2]);
