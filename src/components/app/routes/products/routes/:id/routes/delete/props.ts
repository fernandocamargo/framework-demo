import { matches } from "@/components/app/helpers/intent";

export default ({
  intent,
  params: { id },
  routes: {
    data: person,
    location: { search },
    navigate,
    outletContext,
  },
}) => ({
  guest: person === null,
  id: Number(id),
  intent: intent ?? (matches(outletContext) ? outletContext : undefined),
  navigate,
  query: search,
});
