export default ({ enabled, handlers: { save }, shortcut }) => ({
  "Mod+S": { label: shortcut, run: save, when: enabled },
});
