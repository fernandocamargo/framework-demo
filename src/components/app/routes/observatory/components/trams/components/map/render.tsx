import { MAP_HEIGHT, MAP_WIDTH } from "@/services/trams/constants";

import { HELSINKI_IMAGE, HELSINKI_SMALL } from "./constants";

export default ({ className, i18n: { map } }) => (
  <div className={`map ${className}`}>
    <img
      alt={map}
      fetchPriority="high"
      height={MAP_HEIGHT}
      sizes="(max-width: 40rem) 90vw, 56rem"
      src={HELSINKI_IMAGE}
      srcSet={`${HELSINKI_SMALL} 480w, ${HELSINKI_IMAGE} ${MAP_WIDTH}w`}
      width={MAP_WIDTH}
    />
  </div>
);
