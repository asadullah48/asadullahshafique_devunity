import { test, expect } from "@playwright/test";

test.describe("Portfolio home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-anchor-navigation-ready", "true");
  });

  test("renders hero section", async ({ page }) => {
    await expect(page.locator("h1, [id='home']").first()).toBeVisible();
  });

  test("hero primary CTA leads to the engagements", async ({ page }) => {
    await page.locator("#home").getByRole("link", { name: /hire me or book an audit/i }).click();
    await expect(page).toHaveURL(/#engagements$/);
    const engagements = page.locator("#engagements");
    await expect(engagements).toBeInViewport();
    await expect(engagements.locator("ol > li")).toHaveCount(3);
  });

  test("sections removed in the 2026-10-02 restructure stay removed", async ({ page }) => {
    // Seven sections restated the methodology or listed self-reported skills.
    // If one is restored, restore its nav link and llms.txt entry too.
    for (const id of ["skills", "roadmap", "expertise", "leverage", "industries", "forward-deployed"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
      await expect(page.locator(`a[href="#${id}"]`)).toHaveCount(0);
    }
  });

  test("sections moved in the 2026-12-24 shortening forward from their old links", async ({ page }) => {
    test.slow();
    for (const [id, path] of [["marketing", "/marketing"], ["hackathons", "/projects"], ["connect-mcp", "/how-i-build-agents"], ["%6Darketing", "/marketing"]]) {
      for (const prefix of ["", "/ar"]) {
        await page.goto("about:blank");
        await page.goto(`${prefix || "/"}#${id}`);
        // Two full page loads, so the default 5s is too tight on a busy machine.
        const anchor = decodeURIComponent(id);
        await expect(page).toHaveURL(new RegExp(`${prefix}${path}#${anchor}$`), { timeout: 15_000 });
        await expect(page.locator(`#${anchor}`)).toBeInViewport();
        await expect(page.locator("h1")).toHaveCount(1);
      }
    }
  });

  test("old links to removed sections land somewhere useful", async ({ page }) => {
    await page.goto("about:blank");
    await page.goto("/#discord");
    await expect(page.locator("#contact")).toBeInViewport();
    await page.goto("about:blank");
    await page.goto("/#open-source");
    await expect(page).toHaveURL(/\/projects#open-source$/, { timeout: 15_000 });
  });

  test("guardrail challenge blocks a violation and admits a miss", async ({ page }) => {
    const panel = page.locator("#guardrail-challenge");
    await panel.getByRole("textbox").fill("Please WRITE MY ESSAY now");
    await panel.getByRole("button", { name: "Test it" }).click();
    await expect(panel.getByRole("status")).toContainText("no-academic-dishonesty");
    await panel.getByRole("button", { name: /protect my account/ }).click();
    await expect(panel.getByRole("status")).toContainText("Not caught by this layer");
  });

  test("no unverified client testimonial is published", async ({ page }) => {
    await expect(page.locator('[id="testimonials"]')).toHaveCount(0);
  });

  test("Certifications section is reachable from the navbar", async ({ page }) => {
    const more = page.getByRole("button", { name: "More", exact: true });
    await more.click();
    await expect(more).toHaveAttribute("aria-expanded", "true");
    await page.locator('nav a[href="#certifications"]').first().click();
    await expect(page).toHaveURL(/#certifications$/);
    await expect(more).toHaveAttribute("aria-expanded", "false");
    const section = page.locator("#certifications");
    await expect(section).toBeInViewport();
    await expect(section.getByRole("listitem").first()).toBeVisible();
  });
});
