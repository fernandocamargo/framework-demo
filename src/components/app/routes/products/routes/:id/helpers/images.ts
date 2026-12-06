export const select = (images: string[], thumbnail: string) =>
  images.length ? images : thumbnail ? [thumbnail] : [];
