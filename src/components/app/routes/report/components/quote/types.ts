import type props from "@/components/app/routes/report/components/rates/props";

export type Props = ReturnType<typeof props>["rows"][number] & {
  range: string;
};
