import type { Decorator, Preview } from "@storybook/react-vite";
import type { CSSProperties } from "react";

import { theme } from "#framework/storybook/theme.ts";
import { titleOf } from "#framework/storybook/titles.ts";

import { LOCALES, MODES, ROOT_CLASS, SKINS } from "./constants.ts";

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
  MODES.includes(value) ? value : MODES[0];

export const inRoot: Decorator = (Story, context) =>
  context.parameters.isRoot || context.title === titleOf(ROOT_CLASS) ? (
    <Story />
  ) : (
    <div
      className={ROOT_CLASS}
      data-mode={modeOf(String(context.globals.mode))}
      style={stageStyle(
        Boolean(context.parameters.fullBleed),
        context.viewMode,
      )}
    >
      <Story />
    </div>
  );

export const describe = (value: (typeof LOCALES)[number]) => {
  const names = new Intl.DisplayNames([value], { type: "language" });
  const label = names.of(value);

  return {
    title: label ? `${label.charAt(0).toUpperCase()}${label.slice(1)}` : value,
    value,
  };
};

export default {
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
  initialGlobals: { locale: LOCALES[0], mode: MODES[0], skin: SKINS[0] },
  parameters: {
    docs: { theme },
    layout: "fullscreen",
  },
} satisfies Preview;
