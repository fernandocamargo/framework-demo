import type props from "@/components/app/routes/stock/props";

export type Props = Omit<ReturnType<typeof props>["rows"][number], "key">;
