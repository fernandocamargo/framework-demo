import { request } from "./helpers";

export function readLanguage(init: RequestInit | undefined) {
  return new Headers(init?.headers).get("Accept-Language");
}

afterEach(vi.unstubAllGlobals);

test("a request's header replaces the default of the same name, whatever its case", async () => {
  const wire = vi.fn<typeof fetch>().mockResolvedValue(new Response(null));
  vi.stubGlobal("fetch", wire);

  await request(
    { base: "https://rates.test/", headers: { "Accept-Language": "en-US" } },
    "latest",
    { headers: { "accept-language": "pt-BR" } },
  );

  expect(readLanguage(wire.mock.calls[0]?.[1])).toBe("pt-BR");
});
