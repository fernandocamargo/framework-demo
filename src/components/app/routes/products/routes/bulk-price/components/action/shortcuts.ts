export default ({ enabled, handlers: { activate }, shortcut }) => ({
  "Mod+Enter": { label: shortcut, run: activate, when: enabled },
});
