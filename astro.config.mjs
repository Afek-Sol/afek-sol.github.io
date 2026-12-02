import { defineConfig } from "astro/config";
import { profile } from "./src/data/profile.ts";
export default defineConfig({
  site: profile.site,
  trailingSlash: "always",
  output: "static",
});
