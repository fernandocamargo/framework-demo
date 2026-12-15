export const match = (value: string, search: string) =>
  value.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
