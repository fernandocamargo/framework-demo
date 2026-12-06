import mocks from "./mocks";

test("forget resolves without a result", () => {
  expect(mocks.forget.typical).toBeUndefined();
});
