import { exportRecordingText } from "./adapter.mjs";
chrome.devtools.recorder.registerRecorderExtensionPlugin(
  {
    stringify: exportRecordingText,
    stringifyStep: () => "Export the complete product search flow.",
  },
  "Product search",
  "application/json",
);
