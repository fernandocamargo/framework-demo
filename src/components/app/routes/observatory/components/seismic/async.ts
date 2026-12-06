import { retain } from "@/services/earthquakes/helpers/feed";

import { present } from "./helpers/catalogue";

export const stream = { reducer: retain };
export const query = { select: present };

export default async ({
  services: {
    earthquakes: { watch },
  },
  signal,
}) => watch(signal);

export const detail = ({
  services: {
    earthquakes: { detail },
  },
}) => detail;
