// What this app injects, as the framework's interfaces. `environment.ts` supplies the values.

import "framework";

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
    readonly VITE_FAILURES_URL?: string;
    readonly VITE_MAPBOX_TOKEN?: string;
  }
}

declare module "framework" {
  interface Env {
    /** Where DummyJSON answers. */
    apiUrl: string;
    failuresUrl?: string;
    mapboxToken?: string;
  }

  /** The app's fixed data source. */
  interface Entity {
    id: string;
  }
}
