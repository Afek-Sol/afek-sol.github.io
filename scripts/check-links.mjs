import fs from "node:fs/promises";
import path from "node:path";
const root = path.resolve("dist");
let checked = 0;
const failures = [];
async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) await walk(f);
    else if (e.name.endsWith(".html")) {
      const html = await fs.readFile(f, "utf8");
      for (const m of html.matchAll(
        /(?:href|src|poster|data)="([^"#]+)(?:#[^"]*)?"/g,
      )) {
        const href = m[1];
        if (/^(https?:|mailto:|tel:|data:)/.test(href)) continue;
        const target = href.startsWith("/")
          ? path.join(root, href)
          : path.resolve(path.dirname(f), href);
        const candidates = [target, path.join(target, "index.html")];
        let ok = false;
        for (const c of candidates) {
          try {
            if ((await fs.stat(c)).isFile()) ok = true;
          } catch {}
        }
        checked++;
        if (!ok) failures.push(`${path.relative(root, f)} -> ${href}`);
      }
    }
  }
}
await walk(root);
console.log(`${checked} internal file references checked`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
