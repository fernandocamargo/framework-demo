import { onCLS, onINP, onLCP } from "web-vitals";
import type { Metric } from "web-vitals";

import Root from "@/components/root";
import { bootstrap } from "framework";

export const report = (metric: Metric) => {
  if (import.meta.env.DEV) console.info(metric);
};

export const observeVitals = () => {
  if (!import.meta.env.DEV) return;

  onCLS(report);
  onINP(report);
  onLCP(report);
};

export const start = () => bootstrap(Root, { onBeforeMount: observeVitals });

void start();
