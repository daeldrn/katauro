const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = new URL(
  configuredSiteUrl || "https://www.katauro.com",
).origin;

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
