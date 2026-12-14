import { format } from "@/components/app/routes/products/helpers/category";

test("category names match the formatted stock headings", () => {
  expect(format("mobile-accessories")).toBe("Mobile Accessories");
  expect(format("vehicle")).toBe("Vehicle");
});
