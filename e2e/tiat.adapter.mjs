export default {
  afterSteps: "",
  beforeSteps: `  await mockSession(page);
  await mockProducts(page);
  await page.goto("/products");
  await enter(page);`,
  fixtures: { search: "lamp" },
  imports: `import { mockProducts } from "./fixtures/products.ts";
import { enter, mockSession } from "./fixtures/session.ts";`,
};
