import { profile } from "../data/profile";
export function GET() {
  return new Response(
    "User-agent: *\nAllow: /\nSitemap: " + profile.site + "/sitemap.xml\n",
    { headers: { "Content-Type": "text/plain" } },
  );
}
