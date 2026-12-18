// What Storybook shows: every component folder below src/components, each with a story file the
// framework writes. Storybook (main.ts) and `npm run stories`
// read these same options.
import { LOCALES, SKINS } from "./constants.ts";
import { palette } from "./palette.ts";

export default {
  brand: "Stockroom · Component Workshop",
  designSystem: {
    name: "Stockroom Figma Design System",
    sourceName: "Figma Simple Design System (figma/sds)",
    sourceUrl: "https://github.com/figma/sds",
    url: "https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr",
  },
  localeCount: LOCALES.length,
  network: ".storybook/network.ts",
  palette,
  root: "src",
  skinCount: SKINS.length,
};
