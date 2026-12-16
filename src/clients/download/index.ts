export const delay = (resolve: () => void) => setTimeout(resolve, 0);

export const waitTick = () => new Promise<void>(delay);

export const saveText = async (
  filename: string,
  content: string,
  mimeType: string,
) => {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }));

  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.append(link);

  try {
    link.click();
    link.remove();
    await waitTick();
  } finally {
    link.remove();
    URL.revokeObjectURL(url);
  }
};

export default () => ({ saveText });
