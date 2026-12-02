import fs from "node:fs/promises";
import path from "node:path";
const media = await fs.readdir("public/media");
if (media.some((n) => n.toLowerCase().startsWith("auto4you")))
  throw Error("Auto4You media must not be public");
async function check(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, e.name);
    if (e.isDirectory()) await check(file);
    else if (/\.(html|css|js)$/.test(file)) {
      const text = await fs.readFile(file, "utf8");
      if (
        /auto4you-demo|auto4you-home|auto4you-details|demo-rate|demo-price/.test(
          text,
        )
      )
        throw Error("Obsolete demo reference: " + file);
      if (/Afek Sulimani|סולימני|90\/100|2025\s*[—–-]\s*Present/.test(text))
        throw Error("Outdated identity or resume content: " + file);
    }
  }
}
await check("dist");
console.log(
  "Identity, employment, GPA, and Auto4You publication boundaries checked.",
);
