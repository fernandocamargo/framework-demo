export type Mounts = { maps: Element[] };

export type Feed = {
  receive: (text: string) => void;
  subscribed: boolean;
};
