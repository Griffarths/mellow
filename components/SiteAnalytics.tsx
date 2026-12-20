import Script from "next/script";
import { ANALYTICS_TOKEN } from "@/lib/analytics";

// Cloudflare Web Analytics (no cookie). Page changes inside the site are
// counted by the script.
export function SiteAnalytics() {
  if (!ANALYTICS_TOKEN) return null;
  return (
    <Script
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: ANALYTICS_TOKEN })}
      strategy="afterInteractive"
    />
  );
}
