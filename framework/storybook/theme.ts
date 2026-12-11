import { create } from "storybook/theming/create";

export const brandMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="176" height="26" viewBox="0 0 176 26" fill="none">' +
    '<rect x="1" y="4" width="18" height="18" fill="#1b1a16"/>' +
    '<rect x="12" y="4" width="7" height="7" fill="#ff5a00"/>' +
    '<text x="27" y="17.5" fill="#1b1a16" font-family="Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-0.02em">Stockroom</text>' +
    '<text x="101" y="17.5" fill="#635d52" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace" font-size="10.5" font-weight="500" letter-spacing="0.06em">WORKSHOP</text>' +
    "</svg>",
)}`;

export const theme = create({
  appBg: "#f4efe4",
  appBorderColor: "#d8d0c0",
  appBorderRadius: 2,
  appContentBg: "#fbf9f4",
  appPreviewBg: "#f6f1e6",
  barBg: "#f4efe4",
  barHoverColor: "#1b1a16",
  barSelectedColor: "#ff5a00",
  barTextColor: "#575248",
  base: "light",
  booleanBg: "#ebe4d5",
  booleanSelectedBg: "#1b1a16",
  brandImage: brandMark,
  brandTarget: "_self",
  brandTitle: "Stockroom Workshop",
  brandUrl: "../",
  buttonBg: "#fbf9f4",
  buttonBorder: "#c8bfb0",
  colorPrimary: "#ff5a00",
  colorSecondary: "#1b1a16",
  fontBase: '"Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace',
  inputBg: "#fbf9f4",
  inputBorder: "#c8bfb0",
  inputBorderRadius: 2,
  inputTextColor: "#1b1a16",
  textColor: "#1b1a16",
  textInverseColor: "#fbf9f4",
  textMutedColor: "#5c574d",
});
