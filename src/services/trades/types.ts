export type Trade = {
  id: number;
  price: number;
  quantity: number;
  side: "buy" | "sell";
  time: string;
};

export type TradePayload = {
  price: number;
  qty: number;
  side: Trade["side"];
  timestamp: string;
  trade_id: number;
};
