import { STYLE } from "@/clients/openfreemap/constants";

import { includes } from "./helpers/markers";

export default ({ mapStyle = STYLE, tiles = [] }) => ({
  mapStyle,
  markers: tiles.filter(includes),
});
