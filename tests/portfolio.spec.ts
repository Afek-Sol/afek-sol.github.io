import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/about/",
  "/experience/",
  "/projects/",
  "/projects/auto4you/",
  "/projects/personal-attendance/",
  "/projects/travel-planner/",
  "/projects/super-pacman/",
  "/resume/",
  "/contact/",
];
for (const width of [375, 768, 1024, 1440]) {
  for (const route of routes) {
    test(`${width}px ${route}: direct route, responsive layout, accessibility`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.title()).toContain("Afek Sulimani");
      expect(
        await page.locator("meta[name=description]").getAttribute("content"),
      ).toBeTruthy();
      expect(
        await page.locator("link[rel=canonical]").getAttribute("href"),
      ).toBe("https://afek-sulimani.github.io" + route);
      await page.locator("img").evaluateAll(async (es) => {
        for (const el of es) {
          const i = el as HTMLImageElement;
          i.loading = "eager";
          await i.decode();
        }
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(
        await page.locator("img").evaluateAll((es) =>
          es.every((el) => {
            const i = el as HTMLImageElement;
            return i.complete && i.naturalWidth > 0;
          }),
        ),
      ).toBe(true);
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(axe.violations).toEqual([]);
      expect(errors).toEqual([]);
      if (width === 375 || width === 1440)
        await page.screenshot({
          path: `${process.env.QA_DIR || "test-results/screenshots"}/${route === "/" ? "home" : route.split("/").filter(Boolean).join("-")}-${width}.png`,
          fullPage: true,
        });
      await page.reload();
      await expect(page.locator("h1")).toBeVisible();
    });
  }
}
test("mobile menu, keyboard navigation, escape, active navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Menu", exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Experience", exact: true })
    .click();
  await expect(page).toHaveURL(/\/experience\/$/);
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "Experience" }),
  ).toHaveAttribute("aria-current", "page");
});
test("themes persist, all pages remain accessible in dark mode", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
  await page.screenshot({
    path: `${process.env.QA_DIR || "test-results/screenshots"}/contact-dark.png`,
    fullPage: true,
  });
});
test("resume downloads and contact destinations", async ({ page, context }) => {
  await page.goto("/resume/");
  for (const lang of ["English", "Hebrew"]) {
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: `Download ${lang} CV` }).click();
    const file = await download;
    expect(file.suggestedFilename()).toMatch(/afek-sulimani-(en|he)\.pdf/);
  }
  await page.goto("/contact/");
  await expect(
    page.getByRole("link", { name: "Open Email Client" }),
  ).toHaveAttribute("href", "mailto:afek5353@gmail.com");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy Email" }).click();
  await expect(page.getByRole("status")).toContainText("Email copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "afek5353@gmail.com",
  );
});
test("real videos decode and captions load without autoplay", async ({
  page,
}) => {
  for (const route of [
    "/projects/auto4you/",
    "/projects/personal-attendance/",
  ]) {
    await page.goto(route);
    const video = page.locator("video");
    await expect(video).not.toHaveAttribute("autoplay");
    await expect(video).toHaveAttribute("preload", "none");
    await video.evaluate(async (v) => {
      const media = v as HTMLVideoElement;
      media.muted = true;
      await media.play();
    });
    await expect
      .poll(() => video.evaluate((v) => (v as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    expect(
      await video.evaluate((v) => (v as HTMLVideoElement).videoWidth),
    ).toBeGreaterThan(0);
    await video.evaluate((v) => (v as HTMLVideoElement).pause());
    if (route.includes("auto4you")) {
      await expect(video.locator("track")).toHaveAttribute("srclang", "en");
      expect(
        await video.evaluate((v) => (v as HTMLVideoElement).duration),
      ).toBeGreaterThanOrEqual(45);
      expect(
        await video.evaluate((v) => (v as HTMLVideoElement).duration),
      ).toBeLessThanOrEqual(90);
    }
  }
});
test("illustrative demo changes calculation and remains labeled", async ({
  page,
}) => {
  await page.goto("/projects/auto4you/");
  await expect(
    page.getByText("Interactive demo · illustrative data.", { exact: false }),
  ).toBeVisible();
  const before = await page.locator("#demo-result").textContent();
  await page.locator("#demo-rate").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#demo-result")).not.toHaveText(before!);
  await expect(page.locator("#demo-rate-label")).toHaveText("11%");
});
