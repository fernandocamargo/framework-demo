// What this app injects, as the framework's interfaces. `environment.ts` supplies the values.

import "framework";

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
    readonly VITE_FAILURES_URL?: string;
    readonly VITE_MAPBOX_TOKEN?: string;
    readonly VITE_POSTHOG_HOST?: string;
    readonly VITE_POSTHOG_KEY?: string;
    readonly VITE_RECORDER_POC?: string;
  }
}

declare module "framework" {
  interface Env {
    /** Where DummyJSON answers. */
    apiUrl: string;
    failuresUrl?: string;
    mapboxToken?: string;
    posthogHost?: string;
    posthogKey?: string;
  }

  /** The app's fixed data source. */
  interface Entity {
    id: string;
  }
}
