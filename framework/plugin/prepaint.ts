import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";

import { SESSION_STORAGE_KEY } from "#framework/runtime/constants";
import folders from "#framework/shared/folders.cjs";

import { initialSkinOf } from "./pages.ts";
import type { PrepaintCanvas, PrepaintConfig, RawSkinCanvas } from "./types.ts";

export const BASE_IMPORT_PATTERN =
  /import\s+\w+\s+from\s+["'][^"']*\/style\/skins\/([^"'/]+)(?:\/index)?(?:\.ts)?["']/u;

export const ROOT_CANVAS_PATTERN = /:root:has\(\s*&\s*\)\s*\{([^}]*)\}/gu;

export const ROUTE_HUE_PATTERN =
  /:root:has\(\s*&[^)]*\[href\$="([^"]+)"\][^)]*\)\s*\{([^}]*)\}/gu;

export const RESET_TAG_PATTERN =
  /<style\s+id="document-reset">[\s\S]*?<\/style>/u;

export const readDeclaration = (body: string, property: string) => {
  const match = new RegExp(`(?:^|[;\\s])${property}\\s*:\\s*([^;]+)`, "u").exec(
    body,
  );

  return match?.[1]?.trim();
};

export const compareRoutePrefix = (
  left: [string, string],
  right: [string, string],
) => right[0].length - left[0].length || left[0].localeCompare(right[0]);

export const parseSkinCanvas = (source: string): RawSkinCanvas => {
  const result: RawSkinCanvas = {};
  const baseMatch = BASE_IMPORT_PATTERN.exec(source);

  if (baseMatch?.[1]) result.base = baseMatch[1];

  for (const match of source.matchAll(ROOT_CANVAS_PATTERN)) {
    const body = match[1] ?? "";
    const background = readDeclaration(body, "background");
    const colorScheme = readDeclaration(body, "color-scheme");
    const hue = readDeclaration(body, "--root-hue");

    if (background) result.bg = background;

    if (colorScheme) result.c = colorScheme;

    if (hue) result.h = hue;
  }

  const routes: [string, string][] = [];

  for (const match of source.matchAll(ROUTE_HUE_PATTERN)) {
    const route = match[1];
    const hue = readDeclaration(match[2] ?? "", "--root-hue");

    if (route && hue) routes.push([route, hue]);
  }

  if (routes.length)
    result.r = Object.fromEntries(routes.sort(compareRoutePrefix));

  return result;
};

export const resolveSkinCanvas = (
  name: string,
  skins: Map<string, RawSkinCanvas>,
  visited = new Set<string>(),
): PrepaintCanvas => {
  const own = skins.get(name);

  if (!own || visited.has(name)) return {};

  visited.add(name);
  const inherited = own.base ? resolveSkinCanvas(own.base, skins, visited) : {};
  const merged: PrepaintCanvas = {};

  const bg = own.bg ?? inherited.bg;
  const c = own.c ?? inherited.c;
  const h = own.h ?? inherited.h;

  const combinedRoutes = [
    ...Object.entries(inherited.r ?? {}),
    ...Object.entries(own.r ?? {}),
  ];

  if (bg) merged.bg = bg;

  if (c) merged.c = c;

  if (h) merged.h = h;

  if (combinedRoutes.length) {
    const map = new Map(combinedRoutes);
    merged.r = Object.fromEntries([...map.entries()].sort(compareRoutePrefix));
  }

  return merged;
};

export const hasCanvasRule = (canvas: PrepaintCanvas) =>
  Boolean(canvas.bg ?? canvas.c ?? canvas.h);

export const normalizeBase = (base: string) => {
  if (!base || base === "/" || base === "./") return "";

  const trimmed = base.replace(/\/+$/u, "");

  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
};

export const extractPrepaint = (
  root: string,
  base: string,
): null | PrepaintConfig => {
  const rootDirectory = path.join(root, "components/root");

  if (!existsSync(rootDirectory)) return null;

  const skinFiles = folders.listSkins(rootDirectory);

  if (!skinFiles.length) return null;

  const raw = new Map<string, RawSkinCanvas>();

  for (const { file, name } of skinFiles)
    if (file) raw.set(name, parseSkinCanvas(readFileSync(file, "utf8")));

  const resolved: Record<string, PrepaintCanvas> = {};

  for (const { name } of skinFiles) {
    const canvas = resolveSkinCanvas(name, raw);

    if (hasCanvasRule(canvas)) resolved[name] = canvas;
  }

  if (!Object.keys(resolved).length) return null;

  return {
    b: normalizeBase(base),
    d: initialSkinOf(root),
    k: `persist:${SESSION_STORAGE_KEY}`,
    s: resolved,
  };
};

export const buildPrepaintScript = (config: PrepaintConfig) => {
  const payload = JSON.stringify(config).replaceAll("<", String.raw`\u003c`);

  return `<script id="framework-prepaint">(()=>{try{var c=${payload},s=c.d;try{var r=localStorage.getItem(c.k);if(r){var j=JSON.parse(r),v=j&&j["settings/style/skin"];if(typeof v==="string"){var u=JSON.parse(v);if(typeof u==="string")s=u}}}catch{}var k=c.s[s]||c.s[c.d];if(!k)return;var p=location.pathname.replace(/\\/+$/,"")||"/";if(c.b&&(p===c.b||p.startsWith(c.b+"/")))p=p.slice(c.b.length)||"/";var h=k.h;if(k.r)for(var m in k.r)if(p===m||p.startsWith(m+"/")){h=k.r[m];break}var a=[];if(h)a.push("--root-hue:"+h);if(k.c)a.push("color-scheme:"+k.c);if(k.bg)a.push("background:"+k.bg);if(!a.length)return;var e=document.createElement("style");e.id="framework-prepaint-style";e.textContent="@layer reset{:root{"+a.join(";")+"}}";document.head.appendChild(e)}catch{}})()</script>`;
};

export const injectPrepaint = (html: string, script: string) => {
  if (!RESET_TAG_PATTERN.test(html) || html.includes('id="framework-prepaint"'))
    return html;

  return html.replace(RESET_TAG_PATTERN, `$&\n    ${script}`);
};

export const captureConfig = (
  state: { base: string; cwd: string },
  config: ResolvedConfig,
) => {
  state.base = config.base;
  state.cwd = config.root;
};

export const transformHtml = (
  source: string,
  state: { base: string; cwd: string },
  html: string,
) => {
  const root = path.resolve(state.cwd, source);
  const config = extractPrepaint(root, state.base);

  return config ? injectPrepaint(html, buildPrepaintScript(config)) : html;
};

export default ({ root }: { root: string }): Plugin => {
  const state = { base: "/", cwd: process.cwd() };

  return {
    configResolved: captureConfig.bind(undefined, state),
    name: "framework:prepaint",
    transformIndexHtml: {
      handler: transformHtml.bind(undefined, root, state),
      order: "pre",
    },
  };
};
