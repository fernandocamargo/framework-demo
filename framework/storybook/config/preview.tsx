import type { Decorator, Preview } from "@storybook/react-vite";

import { LOCALES, ROOT_CLASS, SKINS } from "./constants.ts";

import.meta.glob("/src/clients/flags/index.ts", { eager: true });

export const inRoot: Decorator = (Story, context) =>
  context.title === ROOT_CLASS ? (
    <Story />
  ) : (
    <div className={ROOT_CLASS}>
      <Story />
    </div>
  );

export const describe = (value: (typeof LOCALES)[number]) => ({
  title: value === "en-US" ? "English" : "Português (Brasil)",
  value,
});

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
  initialGlobals: { locale: LOCALES[0], skin: SKINS[0] },
  parameters: { layout: "padded" },
} satisfies Preview;
