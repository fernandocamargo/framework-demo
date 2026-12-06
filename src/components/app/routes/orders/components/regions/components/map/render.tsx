import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import Map from "react-map-gl/maplibre";

import { BOUNDS, STYLESHEET } from "./constants";
import { fit } from "./helpers/events";
import { render } from "./helpers/markers";
import { WEBGL2 } from "./helpers/webgl";

export default ({
  className,
  handlers: { fail, load },
  i18n: { label, tile },
  mapStyle,
  markers,
  routes: {
    location: { search: query },
  },
  search: { region },
  state: { failed, ready },
}) => {
  const circles = markers.map(render.bind(undefined, query, region, tile));

  return (
    WEBGL2 &&
    !failed && (
      <section className={className} aria-label={label} data-ready={ready}>
        <link href={STYLESHEET} precedence="map" rel="stylesheet" />
        <Map
          mapStyle={mapStyle}
          workerUrl={workerUrl}
          attributionControl={{ compact: true }}
          dragRotate={false}
          fadeDuration={0}
          initialViewState={{ bounds: BOUNDS }}
          keyboard={false}
          maxPitch={0}
          onError={fail}
          onLoad={load}
          onResize={fit}
          pitchWithRotate={false}
          touchPitch={false}
        >
          {circles}
        </Map>
      </section>
    )
  );
};
