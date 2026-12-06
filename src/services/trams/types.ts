export type Tram = {
  id: string;
  line: string;
  x: number;
  y: number;
};

export type Position = {
  marker: Tram;
  received: number;
  time: number;
};
