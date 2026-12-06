import { summarize } from "./helpers/paging";

export default async ({
  search: { page, region = "" },
  services: {
    orders: { list },
  },
  signal,
}) => summarize(await list(signal), region, page);
