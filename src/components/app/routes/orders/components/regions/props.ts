import { read } from "./helpers/tiles";

export default ({ routes: { data: tiles } }) => ({
  max: Math.max(1, ...Array.from(tiles, read)),
  tiles,
});
