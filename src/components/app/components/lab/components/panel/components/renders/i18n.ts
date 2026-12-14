export default {
  commits: "{count, plural, =0 {0 commits} one {# commit} other {# commits}}",
  empty: {
    off: "Dormant at 0 overhead. Toggle on, then filter, open a popover, or open a dialog — only committing folders flash while unrelated subtrees stay at 0.",
    on: "Listening for React commits. Interact with the page to see which component folders commit.",
  },
  folders: "{count, plural, =0 {0 folders} one {# folder} other {# folders}}",
  intro:
    "Highlights each component folder as React commits it. Unrelated subtrees stay at zero renders.",
  listLabel: "Component folders committed in this session",
  reset: "Reset",
  status: {
    off: "Dormant · 0 overhead",
    on: "Highlighting commits",
  },
  title: "Render cycles",
  toggle: "Highlight render cycles",
};
