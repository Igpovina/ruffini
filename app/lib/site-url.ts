/**
 * Resolves the canonical site URL across environments.
 *
 * Priority:
 *   1. NEXT_PUBLIC_SITE_URL  — set this to your custom domain in production.
 *   2. VERCEL_PROJECT_PRODUCTION_URL — Vercel's stable production domain.
 *   3. VERCEL_URL — the per-deployment URL (preview deployments).
 *   4. localhost — local development.
 *
 * On Vercel the VERCEL_* vars are injected automatically, so Open Graph and
 * canonical URLs resolve correctly on both preview and production with zero
 * configuration. Override with NEXT_PUBLIC_SITE_URL once a custom domain is
 * connected.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.startsWith("http") ? explicit : `https://${explicit}`;
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;

  const vercelDeploy = process.env.VERCEL_URL;
  if (vercelDeploy) return `https://${vercelDeploy}`;

  return "http://localhost:3000";
}
