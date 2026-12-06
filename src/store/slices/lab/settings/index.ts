import type { Settings } from "@/store/slices/lab/types";

export default (): Settings => ({
  expired: false,
  failureRate: 0,
  force: 0,
  latency: 0,
  offline: false,
  tokenMinutes: 1,
});
