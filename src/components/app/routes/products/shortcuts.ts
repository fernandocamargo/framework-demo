export default ({
  handlers: { nextPage, previousPage },
  i18n: {
    keys: { next: nextLabel, previous: previousLabel, search },
  },
  paging: { next, previous },
}) => ({
  "/": { focus: "input[type=search]", label: search },
  "[": { label: previousLabel, run: previousPage, when: Boolean(previous) },
  "]": { label: nextLabel, run: nextPage, when: Boolean(next) },
});
