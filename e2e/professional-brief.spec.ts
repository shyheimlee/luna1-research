import { expect, test } from "@playwright/test";

test("professional brief exposes evidence and sends feedback through contact", async ({ page }) => {
  let submitted: Record<string, string> | undefined;
  await page.route("**/api/contact", async route => { submitted = route.request().postDataJSON(); await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) }); });
  await page.goto("/recruiter");
  await expect(page.getByRole("heading", { name: "Shyheim Lee" })).toBeVisible();
  await expect(page.locator(".market-pulse")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /GitHub profile/ })).toHaveAttribute("href", "https://github.com/shyheimlee");
  await expect(page.getByRole("link", { name: /Website source/ })).toHaveAttribute("href", "https://github.com/shyheimlee/luna1-research");
  await page.getByRole("link", { name: /Open Decision Lab/ }).click();
  await expect(page).toHaveURL(/\/applied-projects#decision-lab$/);
  const sma = page.locator("#sma-confluence");
  await expect(sma.locator("summary")).toContainText("Technical research overview");
  await expect(sma.locator("summary")).toContainText("Planned — 2027");
  await sma.locator("summary").click();
  await expect(sma.getByRole("heading", { name: "Plan of action" })).toBeVisible();
  await expect(sma).toContainText("No historical backtest or performance results are available.");
  const neptune = page.locator("#neptune");
  await expect(neptune.locator("summary")).toContainText("Financial Integrity & Audit – Project Neptune");
  await neptune.locator("summary").click();
  await expect(neptune.getByText("Conceptual financial data architecture")).toBeVisible();
  await page.locator("summary").filter({ hasText: "Infrastructure finance" }).click();
  await expect(page.getByText("How can a data-center investment be assessed beyond headline returns?")).toBeVisible();
  await page.getByRole("button", { name: "Share a decision or feedback" }).click();
  await expect(page.getByRole("dialog", { name: "Share your perspective" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Share your perspective" })).not.toBeVisible();
  await page.getByRole("button", { name: "Share a decision or feedback" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
  await page.getByLabel("Email", { exact: true }).fill("visitor@example.com");
  await page.getByLabel("Your answer or feedback").fill("This is a safe test of the decision lab feedback form.");
  await page.getByRole("button", { name: /Send feedback/ }).click();
  await expect(page.getByText("Thank you. Your message has been sent.")).toBeVisible();
  expect(submitted?.subject).toBe("Decision Lab feedback");
  await page.getByRole("button", { name: "Close feedback dialog" }).click();
  await expect(page.getByRole("dialog", { name: "Share your perspective" })).not.toBeVisible();
});

test("light mode model panels use transparent backgrounds", async ({ page }) => {
  await page.goto("/recruiter/projects/lee-data-center");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
  const assumptions = page.locator("details").filter({ hasText: "Edit investment & financing assumptions" }).first();
  await expect(assumptions).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("projects, feedback and financial workspaces follow the chosen theme", async ({ page }) => {
  const brightness = async (selector: string) => {
    const color = await page.locator(selector).evaluate(element => getComputedStyle(element).backgroundColor);
    const channels = color.match(/\d+/g)?.slice(0, 3).map(Number);
    expect(channels).toHaveLength(3);
    return Math.max(...channels!);
  };
  await page.goto("/applied-projects");
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.reload();
  expect(await brightness("main")).toBeGreaterThan(200);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  expect(await brightness("main")).toBeLessThan(100);
  await page.getByRole("button", { name: "Share a decision or feedback" }).click();
  expect(await brightness("dialog")).toBeLessThan(100);
  await page.getByRole("button", { name: "Close feedback dialog" }).click();
  await page.goto("/recruiter/projects/lee-data-center");
  expect(await brightness("main")).toBeLessThan(100);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  expect(await brightness("main")).toBeGreaterThan(200);
  await page.goto("/cloudspend");
  expect(await brightness("main > div > div")).toBeGreaterThan(200);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  expect(await brightness("main > div > div")).toBeLessThan(100);
});
