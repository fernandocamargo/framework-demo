export const quote = (date: string, [quote, rate]: [string, number]) => ({
  base: "USD",
  date,
  quote,
  rate,
});

export const expand = ({
  date,
  quotes,
}: {
  date: string;
  quotes: Record<string, number>;
}) => Object.entries(quotes).map(quote.bind(undefined, date));
