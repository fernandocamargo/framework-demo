import { addons } from "storybook/manager-api";

import { render } from "#framework/storybook/labels.ts";
import { theme } from "#framework/storybook/theme.ts";

addons.setConfig({
  sidebar: { collapsedRoots: [], renderLabel: render, showRoots: true },
  theme,
});
