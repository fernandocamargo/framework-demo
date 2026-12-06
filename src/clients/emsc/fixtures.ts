export const create = (
  identifier: string,
  region: string,
  magnitude: number,
  latitude: number,
  longitude: number,
) => ({
  id: identifier,
  properties: {
    depth: 19,
    flynn_region: region,
    lastupdate: "2026-11-23T10:00:00Z",
    lat: latitude,
    lon: longitude,
    mag: magnitude,
    time: "2026-11-23T09:30:00Z",
  },
});

export const ridge = create("ridge", "Pacific Ridge", 4.6, -21.1, -68.1);
export const coast = create("coast", "California Coast", 3.7, 37.7, -122.4);
export const andes = create("andes", "Central Andes", 3.1, -19, -70);

export const catalogue = { features: [ridge, coast] };

export const describe = (
  identifier: string,
  station = identifier === "coast" ? "CAL" : "PAC",
) => ({
  properties: {
    origins: {
      features: [
        {
          properties: {
            arrivals: [
              {
                datetime: "2026-11-23T09:30:08Z",
                id: identifier,
                phase: "P",
                sta: station,
              },
            ],
          },
        },
      ],
    },
  },
});

export const update = { action: "create", data: ridge };
