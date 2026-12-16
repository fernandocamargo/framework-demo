import {
  responseHandlers,
  RESPONSES,
  synchronize,
  titleOf,
} from "@everything-dies/death-by-a-thousand-cuts/storybook/browser";
import type { Decorator, Preview, StoryContext } from "@storybook/react-vite";
import type { MswApi } from "msw-storybook-addon";
import type { CSSProperties } from "react";

import { queries } from "framework";

import { theme } from "./brand.ts";
import { LOCALES, MODES, ROOT_CLASS, SKINS } from "./constants.ts";
import { network } from "./network.ts";

import.meta.glob("/src/clients/flags/index.ts", { eager: true });

export const ISOLATED_STAGE_STYLE: CSSProperties = {
  boxSizing: "border-box",
  padding: "32px",
};

export const ISOLATED_DOCS_STAGE_STYLE: CSSProperties = {
  boxSizing: "border-box",
  minBlockSize: "auto",
  padding: "24px",
};

export const FULL_BLEED_DOCS_STAGE_STYLE: CSSProperties = {
  minBlockSize: "auto",
};

export const stageStyle = (
  fullBleed: boolean,
  viewMode: string,
): CSSProperties | undefined => {
  if (viewMode === "docs")
    return fullBleed ? FULL_BLEED_DOCS_STAGE_STYLE : ISOLATED_DOCS_STAGE_STYLE;

  return fullBleed ? undefined : ISOLATED_STAGE_STYLE;
};

export const modeOf = (value: string) =>
  MODES.find(matchesResponse.bind(undefined, value)) ?? MODES[0];

export const matchesResponse = (value: string, response: string) =>
  value === response;

export const responseOf = (context: StoryContext) =>
  RESPONSES.find(
    matchesResponse.bind(undefined, String(context.globals.response)),
  ) ?? RESPONSES[0];

export let activeResponse: (typeof RESPONSES)[number] = RESPONSES[0];

export const applyResponse = (context: StoryContext & { msw?: MswApi }) => {
  if ("__vitest_browser__" in globalThis || !context.msw) return;

  const response = responseOf(context);

  if (response !== "typical")
    context.msw.use(...responseHandlers(response, network));

  if (response === activeResponse) return;

  activeResponse = response;
  queries.clear();
};

export const inRoot: Decorator = (Story, context) => {
  const response = responseOf(context);

  const story = <Story key={response === "typical" ? undefined : response} />;

  if (context.parameters.isRoot || context.title === titleOf(ROOT_CLASS))
    return story;

  return (
    <div
      className={ROOT_CLASS}
      data-mode={modeOf(String(context.globals.mode))}
      data-route={
        context.parameters.route ? String(context.parameters.route) : undefined
      }
      style={stageStyle(
        Boolean(context.parameters.fullBleed),
        context.viewMode,
      )}
    >
      {story}
    </div>
  );
};

export const describe = (value: (typeof LOCALES)[number]) => {
  const names = new Intl.DisplayNames([value], { type: "language" });
  const label = names.of(value);

  return {
    title: label ? `${label.charAt(0).toUpperCase()}${label.slice(1)}` : value,
    value,
  };
};

export const prepareStory = async (
  context: StoryContext & { msw?: MswApi },
) => {
  applyResponse(context);
  await synchronize(context);
};

export default {
  beforeEach: prepareStory,
  decorators: [inRoot],
  globalTypes: {
    locale: {
      description: "The page's language",
      toolbar: {
        dynamicTitle: true,
        icon: "globe",
        items: LOCALES.map(describe),
        title: "Language",
      },
    },
    mode: {
      description: "The page's color mode",
      toolbar: {
        dynamicTitle: true,
        icon: "contrast",
        items: [...MODES],
        title: "Color Mode",
      },
    },
    response: {
      description: "Service response",
      toolbar: {
        dynamicTitle: true,
        icon: "lightning",
        items: [...RESPONSES],
        title: "Response",
      },
    },
    skin: {
      description: "The page's skin",
      toolbar: {
        dynamicTitle: true,
        icon: "paintbrush",
        items: [...SKINS],
        title: "Skin",
      },
    },
  },
  initialGlobals: {
    locale: LOCALES[0],
    mode: MODES[0],
    response: RESPONSES[0],
    skin: SKINS[0],
  },
  parameters: {
    docs: { theme },
    layout: "fullscreen",
  },
} satisfies Preview;
