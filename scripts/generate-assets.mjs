import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import { profile } from "../src/data/profile.ts";
const b = await chromium.launch({ headless: true });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const font =
  "data:font/ttf;base64," +
  (await fs.readFile("scripts/resume-assets/heebo-regular.ttf")).toString(
    "base64",
  );
for (const lang of ["en", "he"]) {
  let html = await fs.readFile(`scripts/resume-assets/${lang}.html`, "utf8");
  html = html
    .replaceAll("{{name}}", profile.name)
    .replaceAll("{{nameHe}}", profile.nameHe)
    .replaceAll("{{github}}", profile.github)
    .replaceAll("{{font}}", font);
  await p.setContent(html);
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({
    path: "public" + profile.cv[lang],
    format: "A4",
    printBackground: true,
  });
  await fs.copyFile(
    "public" + profile.cv[lang],
    `public/resume/afek-sulimani-${lang}.pdf`,
  );
}
const inter = (
  await fs.readFile(
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  )
).toString("base64");
await p.setContent(
  `<html><head><title>${profile.name}</title><style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,${inter})}</style></head><body style="margin:0;background:#09090b;color:#fafafa;font-family:Inter,system-ui,sans-serif;padding:68px;box-sizing:border-box;height:630px"><div style="font-weight:700;font-size:28px">AS.</div><h1 style="font-size:72px;letter-spacing:-3px;margin:92px 0 16px;font-weight:600">${profile.name}</h1><div style="font-size:36px;color:#a1a1aa">${profile.title}</div><div style="font-size:23px;color:#a1a1aa;margin-top:48px">Backend services · Full-stack applications · Developer tools</div></body></html>`,
);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: "public/social.png" });
await b.close();
console.log("Regenerated public CVs, compatibility copies, and social image.");
