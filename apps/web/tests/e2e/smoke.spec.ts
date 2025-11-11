import { test, expect } from "@playwright/test";

test("landing page renders hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("YOLOland")).toBeVisible();
  await expect(page.getByRole("link", { name: /Empieza/ })).toBeVisible();
});
