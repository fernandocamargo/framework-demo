import type { Quote, Row } from "@/components/app/routes/report/types";

export const read = ({
  change: { value: change },
  code,
  high: { value: high },
  low: { value: low },
  name,
  rate: { value: rate },
}: Quote): Row => ({
  change,
  code,
  high,
  low,
  name,
  rate,
});
