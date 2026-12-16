import { afterEach, expect, test, vi } from "vitest";

import { saveText } from "./index";

export const inspect = function (this: HTMLAnchorElement) {
  expect(this.isConnected).toBe(true);
  expect(this.download).toBe("report-2026-10-16.csv");
  expect(this.href).toBe("blob:report");
};

export async function verifyDownload() {
  vi.useFakeTimers();

  const createObjectURL = vi
    .fn<(blob: Blob) => string>()
    .mockReturnValue("blob:report");

  const revokeObjectURL = vi.fn<(url: string) => void>();

  vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });

  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(inspect);

  const saving = saveText(
    "report-2026-10-16.csv",
    "Code,Name\nBRL,Real",
    "text/csv;charset=utf-8",
  );

  expect(click).toHaveBeenCalledOnce();
  expect(createObjectURL).toHaveBeenCalledOnce();
  expect(createObjectURL.mock.calls[0]?.[0].type).toBe(
    "text/csv;charset=utf-8",
  );
  expect(document.querySelector("a[download]")).toBeNull();
  expect(revokeObjectURL).not.toHaveBeenCalled();
  await vi.runAllTimersAsync();
  await saving;
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:report");
}

export const restore = () => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
};

afterEach(restore);

test(
  "saveText downloads a Blob with the given name and releases its object URL after the click",
  verifyDownload,
);
