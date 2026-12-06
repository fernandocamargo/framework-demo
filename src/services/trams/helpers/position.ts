import { isNumber, isRecord, isText, message } from "@/helpers/message";
import { HELSINKI, MAP_HEIGHT, MAP_WIDTH } from "@/services/trams/constants";
import type { Tram } from "@/services/trams/types";

export const readPosition = (text: string) => {
  const record = message(text);

  if (!record || !("VP" in record) || !isRecord(record.VP)) return undefined;

  const input = record.VP;
  const { east, north, south, west } = HELSINKI;

  if (
    !("oper" in input) ||
    !isNumber(input.oper) ||
    !("veh" in input) ||
    !isNumber(input.veh) ||
    !("tsi" in input) ||
    !isNumber(input.tsi) ||
    !("lat" in input) ||
    !isNumber(input.lat) ||
    !("long" in input) ||
    !isNumber(input.long) ||
    input.lat < south ||
    input.lat > north ||
    input.long < west ||
    input.long > east ||
    !("desi" in input) ||
    !isText(input.desi) ||
    !input.desi
  )
    return undefined;

  const { desi, lat, long, oper, tsi, veh } = input;

  const marker: Tram = {
    id: String(oper) + "/" + String(veh),
    line: desi,
    x: Math.round(((long - west) / (east - west)) * MAP_WIDTH),
    y: Math.round(((north - lat) / (north - south)) * MAP_HEIGHT),
  };

  return { marker, time: tsi };
};
