import { STYLE } from "@/services/orders/constants";

import { includes } from "./helpers/markers";

export default ({ mapStyle = STYLE, tiles = [] }) => ({
  mapStyle,
  markers: tiles.filter(includes),
});
