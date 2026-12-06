export default ({
  handlers: { back, next },
  i18n: {
    keys: { back: backLabel, next: nextLabel },
  },
  state: { address },
}) => ({
  ",": { label: backLabel, run: back, when: !address },
  ".": { label: nextLabel, run: next },
});
