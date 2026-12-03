import type { APIRoute } from "astro";

/* Rebuilt on every deploy, so <lastmod> follows the content */
export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://cv.thangnguyen.io.vn/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
