import { supports } from "./support";

// One probe when the map's chunk loads: each probe makes a WebGL context, and a browser keeps
// only a few of them alive, so a probe at each render could take the context of the map itself.
export const WEBGL2 = supports();
