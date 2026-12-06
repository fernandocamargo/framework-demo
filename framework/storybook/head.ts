export const read = (document: string) => {
  const reset = document.match(
    /<style id="document-reset">[\s\S]*?<\/style>/,
  )?.[0];

  if (!reset) throw new Error("Expected the document reset in index.html");

  return reset;
};
