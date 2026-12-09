# Judge brief

You score 12 texts against a rubric. Do not change any file in this folder except your output file.

1. Read `RUBRIC.md`. It has 25 distinctive elements (D1 to D25) and 5 generic themes (G1 to G5). Ignore the "Manifesto line" column.
2. Read each file `text-01.md` to `text-12.md`. Read only the files in this folder.
3. For each text and each element, give 1 if the text contains the element, else 0.
4. A paraphrase counts as 1. A loose similarity counts as 0. Example: "humans stay in charge" is not D23 unless the text says that the human is the centre, not only a part of a loop.
5. For each 1, quote the sentence from the text that shows it, at most 25 words.
6. Do not guess which model or prompt made a text.

Write one JSON object to your output file, with this shape:

{"text-01": {"D1": {"score": 1, "quote": "..."}, "D2": {"score": 0}, ...}, "text-02": {...}}

Include all 12 texts and all 30 IDs. Then write one line: "done".
