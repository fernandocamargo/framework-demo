import { addons } from "storybook/manager-api";

import { render } from "#framework/storybook/labels.ts";

addons.setConfig({ sidebar: { renderLabel: render, showRoots: false } });
