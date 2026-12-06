import { TRADE_SYMBOL } from "@/clients/kraken/constants";
import { isNumber, isRecord, isText } from "@/helpers/message";
import type { TradePayload } from "@/services/trades/types";

export const isTrade = (value: unknown): value is TradePayload =>
  isRecord(value) &&
  "symbol" in value &&
  value.symbol === TRADE_SYMBOL &&
  "trade_id" in value &&
  isNumber(value.trade_id) &&
  Number.isSafeInteger(value.trade_id) &&
  "price" in value &&
  isNumber(value.price) &&
  value.price > 0 &&
  "qty" in value &&
  isNumber(value.qty) &&
  value.qty > 0 &&
  "side" in value &&
  (value.side === "buy" || value.side === "sell") &&
  "timestamp" in value &&
  isText(value.timestamp) &&
  Number.isFinite(Date.parse(value.timestamp));
