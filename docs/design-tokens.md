# Stockroom design tokens

## Where tokens live

The four root CSS skins in `src/components/root/style/skins/` define Stockroom’s semantic palette, typography, spacing, radii, and motion. Each skin has light and dark values for roles like `surface`, `text`, and `accent`. Component CSS consumes those roles. Stockroom adopts the taxonomy of Figma’s Simple Design System (SDS) and uses its own token names and values. [Figma Simple Design System](https://github.com/figma/sds)

## Export and import

From the repository root, run `npm run tokens`. It calls `node tools/export-tokens.ts` and writes `public/tokens/<skin>.tokens.json` and `public/tokens/index.json`. The index lists the four skin files and their token counts. Pass an output directory to the direct command to export to a scratch location.

Each skin file follows DTCG 2025.10. `light` and `dark` cover the mode values, and `typography`, `dimension`, and `motion` contain shared settings. Same-group references use aliases such as `{dark.accent}`. Browser-dependent expressions like `clamp()`, filters, and CSS gradients are recorded under `$extensions.stockroom.css`. The export reads the base and mode blocks, so route, viewport, pointer, and reduced-motion overrides continue to come from CSS. [DTCG format](https://www.designtokens.org/TR/2025.10/format/)

- **Tokens Studio**. Select the DTCG token format, load the chosen skin JSON into a token set, and use **Export to Figma** to create Variables from supported tokens. To use one collection with Light and Dark modes, prepare matching token paths for the two mode sets and rewrite aliases to those paths before exporting the sets as a theme. Check color support in your installed version and use Figma styles for effects such as shadows. [Token format](https://docs.tokens.studio/manage-settings/token-format), [Export to Figma](https://docs.tokens.studio/figma/export/)
- **Variables REST API**. With Enterprise access and `file_variables:write`, translate the selected skin to the collection, mode, variable, and value changes for `POST /v1/files/:file_key/variables`. Use matching names across Light and Dark, convert colors to Figma RGBA, and convert dimensions to numeric values in the library’s chosen unit. Map aliases to variable IDs or resolve them before upload. [Variables API](https://developers.figma.com/docs/rest-api/variables-endpoints/)

## Reshape a screen

Use `render/skins/<name>.tsx` for markup and layout structure and `style/skins/<name>/index.ts` for component styling and responsive rules. For example, the Orders Monolith render places the region map and ledger in a dispatch grid using the same inputs and components as the default render. Keep accessibility landmarks, structured data, and nested route outlets in the render. Statecharts, async loading, and access checks stay in their existing layers.

## Connect the published library

Once the Organization or Enterprise library is published and node IDs are available, copy the link to each main component or component set. Run `npx figma connect create "<component URL>"` with the Code Connect CLI to scaffold a parserless `.figma.ts` template. Set the component URL and code source path, then map its properties through `figma.selectedInstance` and return an `example` built with `figma.code`. Include the real component import in `imports` and give the template a stable `id`. Publish with `npx figma connect publish` and verify a library instance in Dev Mode. [Code Connect CLI](https://developers.figma.com/docs/code-connect/quickstart-guide/), [Template files](https://developers.figma.com/docs/code-connect/template-files/)
