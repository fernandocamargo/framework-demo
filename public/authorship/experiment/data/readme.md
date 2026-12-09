# The experiment's data

The files behind https://fernandocamargo.github.io/framework-demo/authorship/experiment/ .

- `protocol.md`, `rubric.md`, `prompts/`: written and committed before any text was generated (9 December 2026, 20:06:42, Berlin time).
- `run.sh`: the script that ran the models.
- `outputs/`: the twelve texts (`p0` to `p2`, one per model) and each run's event log.
- `blind-key.json`: which shuffled name (`text-01` to `text-12`) is which text.
- `brief.md`: the brief both judges received.
- `judge-openai.json`, `judge-claude.json`: each judge's 30 scores per text, with the quoted evidence.
- `scores.json`: the combined scores per text.

Published copies differ from the committed files only where each file says so at its top.

File names are lowercase here, as the repository requires. Inside the data, the blind key and the judges' files still use the original names (for example `P0-gpt-6.2-sol.md` for `outputs/p0-gpt-6.2-sol.md`).
