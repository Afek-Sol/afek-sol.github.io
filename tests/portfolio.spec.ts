import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile, siteRoutes } from "../src/data/profile";
const themeButton = "Toggle color theme";
for (const width of [375, 768, 1024, 1440])
  for (const route of siteRoutes)
    test(`${width}px ${route}: route, identity, layout and accessibility`, async ({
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
      expect(await page.title()).toContain(profile.name);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      expect(
        await page.locator("meta[name=description]").getAttribute("content"),
      ).toBeTruthy();
      expect(
        await page.locator("link[rel=canonical]").getAttribute("href"),
      ).toBe(profile.site + route);
      const visible = await page.locator("body").innerText();
      expect(visible).not.toMatch(
        /Sulimani|סולימני|90\/100|2025\s*[—–-]\s*Present/i,
      );
      const structured = JSON.parse(
        await page.locator('script[type="application/ld+json"]').innerHTML(),
      );
      expect(structured.name).toBe(profile.name);
      expect(structured.sameAs).toContain(profile.linkedin);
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
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
      expect(errors).toEqual([]);
      if (width === 375 || width === 1440)
        await page.screenshot({
          path: `${process.env.QA_DIR || "test-results/screenshots"}/${route === "/" ? "home" : route.split("/").filter(Boolean).join("-")}-${width}.png`,
          fullPage: true,
        });
      await page.reload();
      await expect(page.locator("h1")).toBeVisible();
    });
test("mobile keyboard navigation, menu, Escape and current route", async ({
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
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "Experience" }),
  ).toHaveAttribute("aria-current", "page");
});
test("explicit light preference persists; all pages remain accessible in light mode", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: themeButton }).click();
  for (const route of siteRoutes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
  }
  await page.screenshot({
    path: `${process.env.QA_DIR || "test-results/screenshots"}/contact-light.png`,
    fullPage: true,
  });
  await page.getByRole("button", { name: themeButton }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
test("dark default precedes stylesheet and ignores OS light preference", async ({
  browser,
}) => {
  const c = await browser.newContext({ colorScheme: "light" });
  const p = await c.newPage();
  const r = await p.goto(
    profile.site === process.env.PORTFOLIO_URL
      ? profile.site
      : process.env.PORTFOLIO_URL || "http://127.0.0.1:4321",
  );
  const html = await r!.text();
  expect(html).toMatch(/<html[^>]*data-theme="dark"/);
  expect(html.search(/background:\s*#09090b/)).toBeLessThan(
    html.indexOf('rel="stylesheet"'),
  );
  await expect(p.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(
    await p
      .locator("html")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(9, 9, 11)");
  await c.close();
});
test("storage denial and disabled JavaScript retain dark rendering", async ({
  browser,
  baseURL,
}) => {
  for (const javaScriptEnabled of [true, false]) {
    const c = await browser.newContext({
      javaScriptEnabled,
      colorScheme: "light",
    });
    if (javaScriptEnabled)
      await c.addInitScript(() =>
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new DOMException("Unavailable", "SecurityError");
          },
        }),
      );
    const p = await c.newPage();
    await p.goto(baseURL!);
    await expect(p.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(
      await p
        .locator("body")
        .evaluate((el) => getComputedStyle(el).backgroundColor),
    ).toBe("rgb(9, 9, 11)");
    if (javaScriptEnabled) {
      await p.getByRole("button", { name: themeButton }).click();
      await expect(p.locator("html")).toHaveAttribute("data-theme", "light");
    }
    await c.close();
  }
});
test("updated CV downloads, compatible old URLs, and verified contact destinations", async ({
  page,
  context,
  request,
}) => {
  await page.goto("/resume/");
  for (const lang of ["English", "Hebrew"]) {
    const d = page.waitForEvent("download");
    await page.getByRole("link", { name: `Download ${lang} CV` }).click();
    expect((await d).suggestedFilename()).toBe(
      `afek-sol-${lang === "English" ? "en" : "he"}.pdf`,
    );
  }
  for (const lang of ["en", "he"]) {
    const current = await request.get(`/resume/afek-sol-${lang}.pdf`);
    const legacy = await request.get(`/resume/afek-sulimani-${lang}.pdf`);
    expect(current.status()).toBe(200);
    expect(legacy.status()).toBe(200);
    expect(await current.body()).toEqual(await legacy.body());
  }
  await page.goto("/contact/");
  await expect(page.getByRole("link", { name: "Send Email" })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  await expect(page.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "href",
    profile.cv.en,
  );
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy Email" }).click();
  await expect(page.getByRole("status")).toContainText("Email copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    profile.email,
  );
});
test("Personal Attendance real video plays without autoplay", async ({
  page,
}) => {
  await page.goto("/projects/personal-attendance/");
  const v = page.locator("video");
  await expect(v).toHaveCount(1);
  await expect(v).not.toHaveAttribute("autoplay");
  await expect(v).toHaveAttribute("preload", "none");
  await v.evaluate(async (el) => {
    const m = el as HTMLVideoElement;
    m.muted = true;
    await m.play();
  });
  await expect
    .poll(() => v.evaluate((el) => (el as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0);
  expect(
    await v.evaluate((el) => (el as HTMLVideoElement).videoWidth),
  ).toBeGreaterThan(0);
});
test("Auto4You is text-only, concise, and removed assets are unavailable", async ({
  page,
  request,
}) => {
  await page.goto("/projects/auto4you/");
  await expect(
    page.locator("main video, main img, main iframe, main input"),
  ).toHaveCount(0);
  await expect(
    page.getByText(
      "Currently in development. A product demonstration will be available in a future update.",
      { exact: true },
    ),
  ).toBeVisible();
  const count = (await page.locator(".product-overview").innerText()).split(
    /\s+/,
  ).length;
  expect(count).toBeGreaterThanOrEqual(120);
  expect(count).toBeLessThanOrEqual(200);
  for (const filename of [
    "auto4you-demo.mp4",
    "auto4you-demo.webm",
    "auto4you-en.vtt",
    "auto4you-home.webp",
    "auto4you-details.webp",
  ])
    expect((await request.get("/media/" + filename)).status()).toBe(404);
  await expect(page.getByRole("link", { name: /GitHub/ })).toHaveCount(0);
});
test("homepage prioritizes implemented projects and correct employment end date", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    `Hi, I’m ${profile.name}.`,
  );
  const names = await page.locator(".project-row h3").allTextContents();
  expect(names.map((n) => n.trim())).toEqual([
    "Personal Attendance",
    "Travel Planner",
    "Super Pacman",
    "Auto4You",
  ]);
  await page.goto("/experience/");
  await expect(page.locator('time[datetime="2026-10-31"]')).toHaveText(
    "October 31, 2026",
  );
});
