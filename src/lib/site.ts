// Single source of truth for the site origin.
// Inlined by Next for NEXT_PUBLIC_* vars in both server and client bundles.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://megatools-tau.vercel.app"
).replace(/\/+$/, "");
