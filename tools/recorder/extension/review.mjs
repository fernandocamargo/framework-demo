import { approveDraft, validateDraft } from "./adapter.mjs";

const file = document.querySelector("#file");
const query = document.querySelector("#query");
const expected = document.querySelector("#expected");
const button = document.querySelector("#download");
const status = document.querySelector("#status");
const link = document.querySelector("#approved-file");

let draft;
let latestSelection = 0;

function ready() {
  button.disabled = !(draft && query.value && expected.value);
}

file.onchange = async () => {
  const selection = ++latestSelection;
  draft = null;
  button.disabled = true;

  try {
    const selected = file.files[0];

    if (!selected || selected.size > 32_768) throw new Error();
    const candidate = JSON.parse(await selected.text());

    if (selection !== latestSelection) return;

    if (!validateDraft(candidate)) throw new Error();
    draft = candidate;
    status.textContent = "Valid draft. Select both values.";
  } catch {
    if (selection !== latestSelection) return;
    status.textContent = "Invalid draft file.";
  }

  ready();
};

query.onchange = expected.onchange = ready;

document.querySelector("#form").onsubmit = (event) => {
  event.preventDefault();

  try {
    const approved = approveDraft(draft, query.value, expected.value);

    const blob = new Blob([JSON.stringify(approved, null, 2) + "\n"], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Approved file downloaded.";
  } catch {
    status.textContent = "Approval failed.";
  }
};
