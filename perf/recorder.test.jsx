import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { act, memo, useState } from "react";
import { test } from "vitest";

const recorder = readFileSync(
  path.join(import.meta.dirname, "recorder.js"),
  "utf8",
);

function page(markup) {
  const window = new JSDOM(markup, { runScripts: "outside-only" }).window;
  window.eval(recorder);
  const element = window.document.body.firstElementChild;
  const root = { current: {} };

  const fiber = {
    actualDuration: 0,
    alternate: null,
    child: null,
    flags: 1,
    memoizedProps: {},
    return: root.current,
    subtreeFlags: 0,
    tag: 0,
    type: function Control() {},
  };

  element.__reactFiber$test = fiber;
  root.current.child = fiber;

  const commit = () => {
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__.onCommitFiberRoot(1, root);
    fiber.alternate = { child: null, memoizedProps: fiber.memoizedProps };

    return window.__renders.at(-1).components[0].dom;
  };

  commit(); // React's first mount gives the recorder its starting property values.

  return { commit, element, window };
}

test("a native selection changed before its controlled commit changes the page", () => {
  const { commit, element } = page(
    '<select><option value="name">Name</option><option value="price">Price</option></select>',
  );

  element.value = "price";
  assert.equal(commit(), true);
  element.value = "price";
  assert.equal(commit(), false);
});

test("a select with duplicate values still counts a different selected index", () => {
  const { commit, element } = page(
    '<select><option value="same">First</option><option value="same">Second</option></select>',
  );

  element.selectedIndex = 1;
  assert.equal(element.value, "same");
  assert.equal(commit(), true);
});

test("typing into a controlled input changes the page at its commit", () => {
  const { commit, element } = page('<input value="">');
  element.value = "a";
  assert.equal(commit(), true);
  element.value = "a";
  assert.equal(commit(), false);
});

test("checking a native checkbox changes the page at its commit", () => {
  const { commit, element } = page('<input type="checkbox">');
  element.checked = true;
  assert.equal(commit(), true);
  assert.equal(commit(), false);
});

test("an option selected without changing an attribute is observed", () => {
  const { commit, element } = page('<option value="price">Price</option>');
  element.selected = true;
  assert.equal(commit(), true);
});

test("text and attributes retain their existing change detection", () => {
  const { commit, element } = page('<div title="old">old</div>');
  element.firstChild.data = "new";
  assert.equal(commit(), true);
  element.setAttribute("title", "new");
  assert.equal(commit(), true);
  element.setAttribute("title", "new");
  assert.equal(commit(), false);
});

test("a user choice in a controlled native select changes its React commit", async () => {
  document.body.innerHTML = '<div id="root"></div>';
  await import("./recorder.js");
  globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__ =
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  const { createRoot } = await import("react-dom/client");
  const root = createRoot(window.document.getElementById("root"));
  let remountInner = () => {};

  function Control() {
    const [value, setValue] = useState("name");
    const [version, setVersion] = useState(0);
    remountInner = () => setVersion((previous) => previous + 1);

    return (
      <div>
        <select
          value={value}
          onChange={(event) => setValue(event.target.value)}
        >
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
        <View version={version} />
      </div>
    );
  }

  function Leaf() {
    return <span>leaf</span>;
  }

  function Show() {
    return <i>inner</i>;
  }

  Show.displayName = "components/leaf";

  function ViewBody({ version }) {
    return <Show key={version} />;
  }

  function StaticView({ version }) {
    return (
      <>
        <Leaf />
        <ViewBody version={version} />
      </>
    );
  }

  const View = memo(StaticView);
  View.displayName = "components/leaf";
  View.preload = () => {};

  await act(async () => root.render(<Control />));

  assert.equal(
    window.__renders
      .at(-1)
      .components.find((component) => component.name === "Leaf").within,
    "components/leaf",
  );

  const select = window.document.querySelector("select");
  const mutations = [];

  const observer = new window.MutationObserver((records) =>
    mutations.push(...records),
  );

  observer.observe(select, {
    attributes: true,
    characterData: true,
    childList: true,
    subtree: true,
  });
  const before = window.__renders.length;

  select.value = "price";
  await act(async () =>
    select.dispatchEvent(new window.Event("change", { bubbles: true })),
  );

  assert.equal(select.value, "price");
  assert.equal(window.__renders.length, before + 1);
  assert.equal(
    window.__renders
      .at(-1)
      .components.find((component) => component.name === "Control").dom,
    true,
  );
  assert.deepEqual([...mutations, ...observer.takeRecords()], []);

  window.__phase = "remount an inner framework layer";
  await act(async () => remountInner());

  const innerUnmount = window.__unmounts.find(
    (component) =>
      component.phase === "remount an inner framework layer" &&
      component.name === "components/leaf",
  );

  assert.equal(innerUnmount?.framework, true);
  assert.equal(innerUnmount?.within, "components/leaf");

  window.__phase = "remove the leaf";
  await act(async () => root.unmount());

  const frameworkUnmounts = window.__unmounts.filter(
    (component) => component.framework,
  );

  assert.equal(frameworkUnmounts.length, 4);

  const rootUnmounts = frameworkUnmounts.filter(
    (component) => component.phase === "remove the leaf",
  );

  assert.equal(rootUnmounts.length, 3);
  const viewBodyUnmount = rootUnmounts.find(({ name }) => name === "ViewBody");
  assert.equal(viewBodyUnmount?.within, "components/leaf");
  assert.equal(
    rootUnmounts.filter(({ name }) => name === "components/leaf").length,
    2,
  );
  assert.deepEqual(
    { ...rootUnmounts[0] },
    {
      framework: true,
      name: "components/leaf",
      phase: "remove the leaf",
      within: "components/leaf",
    },
  );
});
