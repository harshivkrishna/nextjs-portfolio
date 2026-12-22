function normalizeSiteUrl(url: string) {
  const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  return withProtocol.replace(/\/+$/, "");
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://harshivkrishna.vercel.app"
);

export const siteName = "Harshivkrishna — Freelance Web Developer";

export const siteDescription =
  "Freelance web developer in Chennai building fast, conversion-ready websites, e-commerce stores and web apps with Next.js, React and Node.js.";

// Update when meaningful content changes so sitemap lastModified stays stable between builds.
export const siteLastModified = new Date("2026-12-22T00:00:00.000Z");
