export type Place = {
  code: string;
  currencies: string[];
  name: string;
};

export type Directory = { data: { countries: Place[] } };
