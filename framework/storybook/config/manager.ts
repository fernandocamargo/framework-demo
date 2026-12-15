import { addons } from "storybook/manager-api";

import { render } from "#framework/storybook/labels.ts";
import { migrateLegacyPath } from "#framework/storybook/titles.ts";

import { theme } from "./brand.ts";

if (globalThis.window) {
  const url = new URL(window.location.href);
  const current = url.searchParams.get("path");
  const migrated = current ? migrateLegacyPath(current) : undefined;

  if (migrated) {
    url.searchParams.set("path", migrated);
    window.history.replaceState(null, "", url.toString());
  }
}

addons.setConfig({
  sidebar: { collapsedRoots: [], renderLabel: render, showRoots: true },
  theme,
});
