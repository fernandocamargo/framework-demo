export const capitalize = (text: string) => text.toUpperCase();

export const format = (slug: string) =>
  slug.replaceAll("-", " ").replaceAll(/\b\w/g, capitalize);
