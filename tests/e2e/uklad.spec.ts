import { expect, test } from "@playwright/test";

test("strona główna otwiera się bez przewijania w poziomie", async ({ page }) => {
  const odpowiedz = await page.goto("/");
  expect(odpowiedz?.ok()).toBe(true);
  const przewija = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(przewija).toBe(false);
});
