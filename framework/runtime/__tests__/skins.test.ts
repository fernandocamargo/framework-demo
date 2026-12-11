import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import type { ConfigureStoreOptions } from "@reduxjs/toolkit";
import { act, cleanup, render } from "@testing-library/react";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { runInNewContext } from "node:vm";
import { createElement, lazy, memo, Suspense, useReducer } from "react";
import type { ComponentType } from "react";
import { Provider } from "react-redux";
import ts from "typescript";

import { compileRender } from "#framework/plugin/fixture.ts";
import framework from "#framework/plugin/index.ts";
import { Interim, useInterim } from "#framework/runtime/interim";
import { install } from "#framework/runtime/style";

export type State = { "settings/style/skin": string };

export type Sheet = { default: () => string };

export type Folder = {
  followSkin: () => void;
  readSkin: (state: State) => string | undefined;
  refreshSkin0: (modules: (Sheet | undefined)[]) => void;
  stopFollowingSkin: () => void;
};

export const roots: string[] = [];
export const disposals: (() => void)[] = [];

export const readWhite = () => "color: white;";

export const readBlack = () => "color: black;";

export const readCyan = () => "color: cyan;";

export const readBlue = () => "color: blue;";

export const sheets = {
  dark: { default: readWhite },
  default: { default: readBlack },
};

export const state = (skin: string): State => ({
  "settings/style/skin": skin,
});

export const reduce = (
  current = state("default"),
  action: { payload?: string; type: string },
) => (action.payload ? state(action.payload) : current);

export const ignore = () => undefined;

export const readPadding = () => "padding: 1px;";

export const dispose = (callback: () => void) => disposals.push(callback);

export const reset = () => {
  cleanup();
  disposals.splice(0).forEach(invoke);
  roots.splice(0).forEach(remove);
  document.head.querySelectorAll("style[data-component]").forEach(detach);
  vi.restoreAllMocks();
};

export const invoke = (callback: () => void) => callback();

export const remove = (root: string) =>
  rmSync(root, { force: true, recursive: true });

export const detach = (element: Element) => element.remove();

export const isFolder = <Value>(value: Value): value is Folder & Value =>
  typeof value === "object" &&
  value !== null &&
  "followSkin" in value &&
  "readSkin" in value &&
  "stopFollowingSkin" in value &&
  "refreshSkin0" in value &&
  typeof value.followSkin === "function" &&
  typeof value.readSkin === "function" &&
  typeof value.stopFollowingSkin === "function" &&
  typeof value.refreshSkin0 === "function";

export const prepend = (
  listener: ReturnType<typeof createListenerMiddleware<State>>,
  getDefaultMiddleware: Parameters<
    NonNullable<ConfigureStoreOptions<State>["middleware"]>
  >[0],
) => getDefaultMiddleware().prepend(listener.middleware);

export const compile = (
  lazy: boolean,
  skin = "default",
  includeDefault = true,
  interactive = false,
) => {
  const root = mkdtempSync(path.join(tmpdir(), "framework-skins-"));
  roots.push(root);

  const directory = path.join(
    root,
    lazy ? "src/components/app/routes/report" : "src/components/app",
  );

  mkdirSync(directory, { recursive: true });
  writeFileSync(
    path.join(directory, "style.ts"),
    'export default () => "padding: 1px;";',
  );
  writeFileSync(
    path.join(directory, "render.tsx"),
    interactive
      ? 'import { createElement, useReducer } from "react"; export const increase = (count) => count + 1; export default ({ className }) => { const [count, increaseCount] = useReducer(increase, 0); return createElement("button", { className, onClick: increaseCount }, count); };'
      : 'import { createElement } from "react"; export default ({ className }) => createElement("p", { className }, "Ready");',
  );

  writeFileSync(
    path.join(directory, "placeholder.tsx"),
    'import { createElement } from "react"; export default ({ className }) => createElement("p", { className, role: "status" }, "Waiting");',
  );

  for (const [name, sheet] of Object.entries(sheets)) {
    if (!includeDefault && name === "default") continue;

    const folder = path.join(directory, "style/skins", name);
    mkdirSync(folder, { recursive: true });
    writeFileSync(
      path.join(folder, "index.ts"),
      `export default () => ${JSON.stringify(sheet.default())};`,
    );
  }

  if (lazy)
    writeFileSync(
      path.join(root, "src/components/app/render.tsx"),
      "export default () => null;",
    );

  const listener = createListenerMiddleware<State>();

  const store = configureStore({
    middleware: prepend.bind(undefined, listener),
    preloadedState: state(skin),
    reducer: reduce,
  });

  const plugin = framework({
    cwd: root,
    root: "src",
    runtime: "runtime/index.ts",
  });

  const code = compileRender(plugin, directory);

  if (!code) throw new Error("Missing generated folder");
  const requested: string[] = [];

  const context = {
    directory,
    listener,
    plugin,
    requested,
    store,
  };

  const folder = evaluate(
    context,
    code +
      "\nexport { followSkin, readSkin, refreshSkin0, stopFollowingSkin };\n",
  );

  if (!isFolder(folder)) throw new Error("Missing skin functions");

  if (!isComponent(folder)) throw new Error("Missing component");

  const skinFolder = folder;

  return {
    code,
    directory,
    folder,
    listener,
    plugin,
    requested,
    skinFolder,
    store,
  };
};

export type Context = {
  directory: string;
  listener: ReturnType<typeof createListenerMiddleware<State>>;
  plugin: ReturnType<typeof framework>;
  requested: string[];
  store: ReturnType<typeof configureStore<State>>;
};

export const isComponent = (
  value: unknown,
): value is { default: ComponentType } =>
  typeof value === "object" && value !== null && "default" in value;

export const read = (context: Context, file: string) => {
  const { directory, listener, plugin, store } = context;

  if (file === "react")
    return { createElement, lazy, memo, Suspense, useReducer };

  if (file.endsWith("runtime/style.ts")) return { install };

  if (file.endsWith("runtime/interim.ts")) return { Interim, useInterim };

  if (file.endsWith("session.ts")) return { listener, store };

  if (file === path.join(directory, "style.ts"))
    return { default: readPadding };

  if (file.includes("/skins/dark/")) return sheets.dark;

  if (file.includes("/skins/default/")) return sheets.default;

  if (
    file === path.join(directory, "render.tsx") ||
    file === path.join(directory, "placeholder.tsx")
  ) {
    const source = readFileSync(file, "utf8");

    const transformed =
      plugin.transform.call(
        {
          addWatchFile() {},
          environment: { config: { mode: "development" } },
          error: fail,
        },
        source,
        file,
      )?.code ?? source;

    return evaluate(context, transformed);
  }

  return { default: ignore };
};

export const request = (context: Context, file: string) => {
  context.requested.push(file);

  return Promise.resolve(read(context, file));
};

export const evaluate = (context: Context, source: string) => {
  const { outputText } = ts.transpileModule(
    source.replaceAll("import(", "request("),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  );

  const exports = {};
  runInNewContext(outputText.replaceAll("import.meta.hot", "hot"), {
    CustomEvent,
    document,
    exports,
    globalThis,
    hot: { accept: ignore, dispose },
    request: request.bind(undefined, context),
    require: read.bind(undefined, context),
  });

  return exports;
};

export const active = () =>
  document.head.querySelectorAll<HTMLStyleElement>(
    'style[data-component][data-skin][media="all"]',
  );

export const switchTo = (
  store: ReturnType<typeof compile>["store"],
  skin: string,
) => store.dispatch({ payload: skin, type: "switch" });

test("a folder without a read loads its selected skin and resolves unknown skins", async () => {
  const compiled = compile(false);
  const { code, requested, skinFolder } = compiled;
  const shown = render(show(compiled));
  await act(settle);
  expect(code).toContain("import * as skin");
  expect(code).toContain("const skins =");
  expect(code).not.toMatch(
    /querySkin|loadedSkins|loadSkin|useSuspenseQueries|useSelector|function Folder/,
  );
  expect(code).toContain("listener.startListening");
  expect(code).toContain("import.meta.hot.dispose(stopFollowingSkin)");
  expect(requested.filter(isDefault)).toHaveLength(0);
  expect(shown.queryByRole("status")).toBeNull();
  expect(shown.getByText("Ready").hidden).toBe(false);
  expect(active()).toHaveLength(1);
  expect(active()[0]?.getAttribute("data-skin")).toBe("default");
  expect(skinFolder.readSkin(state("missing"))).toBe("default");
  expect(skinFolder.readSkin(state("toString"))).toBe("default");
});

export const finish = (resolve: () => void) => {
  setTimeout(resolve, 0);
};

export const settle = () => new Promise<void>(finish);

export async function verifySwitch() {
  const compiled = compile(false);
  const shown = render(show(compiled));
  expect(active()[0]?.textContent).toContain("color: black;");
  await act(switchTo.bind(undefined, compiled.store, "dark"));
  expect(active()).toHaveLength(1);
  expect(active()[0]?.getAttribute("data-skin")).toBe("dark");
  expect(active()[0]?.textContent).toContain("color: white;");
  expect(active()[0]?.textContent).toMatch(/^@layer styles/);

  const base = document.head.querySelector<HTMLStyleElement>(
    "style[data-component]:not([data-skin])",
  );

  expect(base?.textContent).toMatch(/^@layer styles/);
  expect(base?.textContent).toContain("padding: 1px;");
  expect(base?.media).toBe("");
  expect(shown.getByText("Ready").hidden).toBe(false);
  expect(compiled.requested).toEqual([]);
  await act(switchTo.bind(undefined, compiled.store, "default"));
  expect(active()).toHaveLength(1);
  expect(active()[0]?.textContent).toContain("color: black;");
  expect(document.head.querySelectorAll("style[data-component]")).toHaveLength(
    3,
  );
  expect(compiled.requested).toEqual([]);
}

test(
  "a skin switch activates only its stylesheet without starting imports",
  verifySwitch,
);

export const isDefault = (file: string) => file.includes("/skins/default/");

export function verifyInactiveHot() {
  const compiled = compile(false);
  const observer = new MutationObserver(ignore);
  observer.observe(document.head, {
    attributes: true,
    characterData: true,
    childList: true,
    subtree: true,
  });

  try {
    compiled.skinFolder.refreshSkin0([{ default: readCyan }]);
    expect(observer.takeRecords()).toEqual([]);
  } finally {
    observer.disconnect();
  }

  switchTo(compiled.store, "dark");
  expect(active()[0]?.textContent).toContain("color: cyan;");
}

test("an inactive skin edit changes no stylesheet", verifyInactiveHot);

export async function verifyHot() {
  const compiled = compile(false, "default", true, true);
  const shown = render(show(compiled));
  const button = shown.getByRole("button");
  act(button.click.bind(button));
  expect(button.textContent).toBe("1");
  act(
    compiled.skinFolder.refreshSkin0.bind(undefined, [{ default: readCyan }]),
  );
  expect(document.head.querySelector('[data-skin="dark"]')).toBeNull();
  await act(switchTo.bind(undefined, compiled.store, "dark"));
  expect(active()[0]?.textContent).toContain("color: cyan;");
  act(
    compiled.skinFolder.refreshSkin0.bind(undefined, [{ default: readBlue }]),
  );
  expect(active()[0]?.textContent).toContain("color: blue;");
  act(compiled.skinFolder.refreshSkin0.bind(undefined, [undefined]));
  await act(switchTo.bind(undefined, compiled.store, "default"));
  await act(switchTo.bind(undefined, compiled.store, "dark"));
  expect(active()[0]?.textContent).toContain("color: blue;");
  expect(shown.getByRole("button")).toBe(button);
  expect(button.textContent).toBe("1");
  expect(compiled.requested).toEqual([]);
}

test(
  "skin dependency hot updates preserve CSS and folder state across switches",
  verifyHot,
);

export const fail = () => {
  throw new Error("Skin transform failed");
};

afterEach(reset);

export const show = ({ folder, store }: ReturnType<typeof compile>) => {
  const props = { children: createElement(folder.default), store };

  return createElement(Provider, props);
};

test("a missing skin with no folder default renders without imports or active skin rules", async () => {
  const compiled = compile(false, "missing", false);
  const shown = render(show(compiled));
  await act(settle);

  expect(compiled.skinFolder.readSkin(state("missing"))).toBeUndefined();
  expect(compiled.requested).toEqual([]);
  expect(shown.queryByRole("status")).toBeNull();
  expect(shown.getByText("Ready").hidden).toBe(false);
  expect(active()).toHaveLength(1);
  expect(active()[0]?.textContent).toBe("");
  expect(active()[0]?.sheet?.cssRules).toHaveLength(0);
});

export async function verifyMissing() {
  const compiled = compile(false, "dark", false);
  render(show(compiled));
  expect(active()).toHaveLength(1);
  expect(active()[0]?.getAttribute("data-skin")).toBe("dark");
  await act(switchTo.bind(undefined, compiled.store, "default"));
  expect(compiled.skinFolder.readSkin(state("default"))).toBeUndefined();
  expect(
    document.head.querySelector('[data-skin="dark"]')?.getAttribute("media"),
  ).toBe("not all");
  expect(
    document.head.querySelector("style[data-component]:not([data-skin])")
      ?.textContent,
  ).toContain("padding: 1px;");
  expect(active()).toHaveLength(1);
  expect(active()[0]?.textContent).toBe("");
  expect(active()[0]?.sheet?.cssRules).toHaveLength(0);
  expect(compiled.requested).toEqual([]);
}

test(
  "selecting an unavailable skin disables the previous skin and preserves the base style",
  verifyMissing,
);

export function verifyStored() {
  const compiled = compile(false, "dark");
  expect(active()).toHaveLength(1);
  expect(active()[0]?.getAttribute("data-skin")).toBe("dark");
  expect(active()[0]?.textContent).toContain("color: white;");
  expect(compiled.requested).toEqual([]);
}

test("a stored skin applies before the first render", verifyStored);

export async function verifyFollowing() {
  const { skinFolder, store } = compile(true);
  const append = vi.spyOn(document.head, "insertBefore");
  skinFolder.followSkin();
  skinFolder.followSkin();
  append.mockClear();
  await act(switchTo.bind(undefined, store, "dark"));
  expect(active()[0]?.getAttribute("data-skin")).toBe("dark");
  expect(append).toHaveBeenCalledTimes(1);
  skinFolder.stopFollowingSkin();
  await act(switchTo.bind(undefined, store, "default"));
  expect(active()[0]?.getAttribute("data-skin")).toBe("dark");
}

test(
  "following twice keeps one listener, and stopping ends it",
  verifyFollowing,
);

export function verifyCascadeOrder() {
  install({
    path: "components/root",
    rules: ".root a { color: black; }",
    skin: "default",
  });
  install({
    path: "components/child",
    rules: ".child { color: white; }",
    skin: "default",
  });
  install({
    path: "components/root",
    rules: ".root a { color: white; }",
    skin: "dark",
  });

  const sheets = Array.from(
    document.head.querySelectorAll<HTMLStyleElement>(
      "style[data-component][data-skin]",
    ),
  );

  const rootDark = sheets.findIndex(
    (sheet) =>
      sheet.dataset.component === "components/root" &&
      sheet.dataset.skin === "dark",
  );

  const childDefault = sheets.findIndex(
    (sheet) =>
      sheet.dataset.component === "components/child" &&
      sheet.dataset.skin === "default",
  );

  expect(rootDark).toBeGreaterThan(-1);
  expect(childDefault).toBeGreaterThan(rootDark);
}

test(
  "switching a parent skin keeps its stylesheet before descendant skins in head",
  verifyCascadeOrder,
);

export function verifyBottomUpMountOrder() {
  install({
    path: "components/app/routes/products/components/create-link",
    rules: ".create-link { color: white; }",
    skin: "default",
  });
  install({
    path: "components/app/routes/products",
    rules: ".products { color: gray; }",
    skin: "default",
  });
  install({
    path: "components/root",
    rules: ".root a { color: black; }",
    skin: "default",
  });

  const order = Array.from(
    document.head.querySelectorAll<HTMLStyleElement>(
      "style[data-component][data-skin]",
    ),
  ).map((sheet) => sheet.dataset.component);

  expect(order).toEqual([
    "components/root",
    "components/app/routes/products",
    "components/app/routes/products/components/create-link",
  ]);
}

test(
  "mounting descendant skins before root or ancestor skins still orders ancestors first",
  verifyBottomUpMountOrder,
);
