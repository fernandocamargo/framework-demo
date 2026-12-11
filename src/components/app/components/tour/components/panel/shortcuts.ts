export default ({
  i18n: {
    keys: { back: backLabel, next: nextLabel },
  },
  state: {
    address,
    events: { back, next },
  },
}) => ({
  ",": { label: backLabel, run: back, when: !address },
  ".": { label: nextLabel, run: next },
});
