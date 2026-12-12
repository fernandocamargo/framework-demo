import { createRoot } from "react-dom/client";
import { onCLS, onINP, onLCP } from "web-vitals";
import type { Metric } from "web-vitals";

import Root from "@/components/root";
import { callbacks, prepareRoute } from "framework";

export const report = (metric: Metric) => {
  if (import.meta.env.DEV) console.info(metric);
};

export const render = async () => {
  if (import.meta.env.DEV) {
    onCLS(report);
    onINP(report);
    onLCP(report);
  }

  await prepareRoute();
  const root = document.getElementById("root");

  if (!root) throw new Error("The app requires a root element.");

  createRoot(root, callbacks).render(<Root />);
};

void render();
