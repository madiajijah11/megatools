// Single source of truth for the site origin.
// Inlined by Next for NEXT_PUBLIC_* vars in both server and client bundles.
const FALLBACK_SITE_URL = "https://megatools-tau.vercel.app";

function normalizeSiteUrl(value: string | undefined): string {
  let url = (value || "").trim().replace(/\/+$/, "");
  if (!url) return FALLBACK_SITE_URL;
  // A bare host ("example.com") is not a valid URL for new URL(); assume https.
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  return url;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
