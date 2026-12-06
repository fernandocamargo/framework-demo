export const change = (
  search: string | URLSearchParams,
  name: string,
  value: string,
) => {
  const parameters = new URLSearchParams(search);

  if (value) parameters.set(name, value);
  else parameters.delete(name);

  return `/orders${parameters.size ? `?${parameters}` : ""}`;
};
