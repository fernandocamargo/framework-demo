export default ({
  disclosure: { isExpanded },
  handlers: { start },
  shortcut: label,
}) => ({
  t: { label, run: start, when: !isExpanded },
});
