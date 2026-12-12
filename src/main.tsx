import { startTransition } from "react";
import { createRoot } from "react-dom/client";
import { onCLS, onINP, onLCP } from "web-vitals";
import type { Metric } from "web-vitals";

import Root from "@/components/root";
import { callbacks, prepareRoute, report as reportFailure } from "framework";

export const report = (metric: Metric) => {
  if (import.meta.env.DEV) console.info(metric);
};

export const reportStartupError = (cause: unknown) => {
  reportFailure(cause, {
    folder: "app",
    handled: false,
    source: "startup",
    surface: "route",
  });
};

export const mount = (application: ReturnType<typeof createRoot>) =>
  application.render(<Root />);

export const render = async () => {
  if (import.meta.env.DEV) {
    onCLS(report);
    onINP(report);
    onLCP(report);
  }

  await prepareRoute();
  const root = document.getElementById("root");

  if (!root) throw new Error("The app requires a root element.");

  const application = createRoot(root, callbacks);
  startTransition(mount.bind(undefined, application));
};

export const start = () => render().catch(reportStartupError);

void start();
