import type { Report } from "@/components/app/routes/stock/types";

export type Props = Omit<Report["rows"][number], "key">;
