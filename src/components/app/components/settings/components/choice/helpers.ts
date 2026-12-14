export const matches = (label: string, option: string) => option === label;

export const choose = <Option extends string>(
  label: string,
  options: readonly Option[],
  set: (option: Option) => void,
) =>
  function selectOption() {
    const match = options.find(matches.bind(undefined, label));

    if (match) set(match);
  };
