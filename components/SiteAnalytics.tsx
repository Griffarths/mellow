"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { ANALYTICS_TOKEN } from "@/lib/analytics";

// Cloudflare Web Analytics (no cookie), without the TikTok sign-in page: its
// address carries TikTok's authorization code (?code=…), which must not be
// recorded anywhere. Page changes inside the site are counted by the script.
export function SiteAnalytics() {
  const pathname = usePathname();
  if (!ANALYTICS_TOKEN || pathname.endsWith("/tiktok-auth")) return null;
  return (
    <Script
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: ANALYTICS_TOKEN })}
      strategy="afterInteractive"
    />
  );
}
