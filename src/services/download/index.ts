export const saveText =
  ({
    clients: {
      download: { saveText },
    },
  }) =>
  (filename: string, content: string, mimeType: string) =>
    saveText(filename, content, mimeType);
