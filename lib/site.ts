/**
 * The site's absolute base URL, used for metadataBase, canonical/OG URLs, the sitemap
 * and robots.txt. Server-only (VERCEL_PROJECT_PRODUCTION_URL is not exposed to the browser).
 *
 * 1. NEXT_PUBLIC_SITE_URL: set this once you have a custom domain.
 * 2. VERCEL_PROJECT_PRODUCTION_URL: set automatically by Vercel (no protocol).
 * 3. Local development.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();
