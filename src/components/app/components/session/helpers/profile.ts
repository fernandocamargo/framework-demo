import type { Profile } from "@/services/auth/types";

export const describe = (person: null | Profile) => ({
  image: person?.image ?? "",
  name: person ? `${person.firstName} ${person.lastName}` : "",
  signedIn: person !== null,
});
