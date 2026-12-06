export type Row = {
  change: number;
  code: string;
  high: number;
  low: number;
  name: string;
  rate: number;
};

export type Props = {
  date: string;
  rows: readonly Row[];
};
