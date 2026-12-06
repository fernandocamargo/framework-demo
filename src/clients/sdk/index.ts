import { call } from "./helpers";
import type { Call } from "./types";

export default ({ environment: { SDK_MOCK_PATH } }) =>
  ({
    call: call.bind(undefined, {
      base: new URL(SDK_MOCK_PATH, document.baseURI),
      writes: new Map(),
    }),
  }) satisfies { call: Call };
