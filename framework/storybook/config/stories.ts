// What Storybook shows: every component folder below src/components, each with a story file the
// framework writes (framework/storybook/stories.ts). Storybook (main.ts) and `npm run stories`
// read these same options.
export default {
  brand: "Stockroom · Component Workshop",
  designSystem: {
    name: "Stockroom Figma Design System",
    sourceName: "Figma Simple Design System (figma/sds)",
    sourceUrl: "https://github.com/figma/sds",
    url: "https://www.figma.com/design/bfAYytVXahbZ24LNmKnnwr",
  },
  network: "framework/storybook/config/network.ts",
  root: "src",
};
