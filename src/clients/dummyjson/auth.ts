export const people = [
  {
    firstName: "Emily",
    id: 1,
    image: "https://placehold.co/32x32?text=Emily",
    lastName: "Johnson",
    password: "emilyspass",
    role: "admin",
    username: "emilys",
  },
  {
    firstName: "Olivia",
    id: 2,
    image: "https://placehold.co/32x32?text=Olivia",
    lastName: "Williams",
    password: "oliviawpass",
    role: "moderator",
    username: "oliviaw",
  },
  {
    firstName: "Avery",
    id: 3,
    image: "https://placehold.co/32x32?text=Avery",
    lastName: "Perez",
    password: "averyppass",
    role: "user",
    username: "averyp",
  },
] as const;

export const match = (username: string, person: { username: string }) =>
  person.username === username;

export const isCredentials = (
  body: unknown,
): body is { password: string; username: string } =>
  body !== null &&
  typeof body === "object" &&
  "username" in body &&
  typeof body.username === "string" &&
  "password" in body &&
  typeof body.password === "string";
