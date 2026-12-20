// The few addresses of the site that need a decision on each visit. Everything
// else is a static file, served by Cloudflare without running this code
// (see run_worker_first in wrangler.jsonc).
import { LOCALES, routing } from "../i18n/routing";
import { APP_STORE_INSTAGRAM_URL, APP_STORE_URL, PLAY_STORE_INSTAGRAM_URL, PLAY_STORE_URL } from "../lib/stores";

type Env = { ASSETS: { fetch(request: Request | URL | string): Promise<Response> } };
const MEDIA = "https://qisndhsdaq4bsmud.public.blob.vercel-storage.com/carousel-studio/";
const ANDROID_PAGE = /^\/(?:(?:en|fr|de|it|es|es-419|pt|pt-BR)\/)?android\/?$/;
const STORE_LINKS: Record<string, { play: string; appStore: string }> = {
  "/qr": { play: PLAY_STORE_URL, appStore: APP_STORE_URL },
  "/instagram": { play: PLAY_STORE_INSTAGRAM_URL, appStore: APP_STORE_INSTAGRAM_URL },
};

// The visitor's language for the home page: the one chosen on the site
// (cookie), else the browser's.
function localeOf(request: Request): string {
  const chosen = /(?:^|;\s*)NEXT_LOCALE=([^;]+)/.exec(request.headers.get("cookie") ?? "")?.[1];
  if (chosen && (LOCALES as readonly string[]).includes(chosen)) return chosen;
  const wanted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => /^\s*q=([\d.]+)/.exec(p)?.[1]).find(Boolean);
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((w) => w.tag && w.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of wanted) {
    const exact = LOCALES.find((l) => l.toLowerCase() === tag);
    if (exact) return exact;
    const language = tag.split("-")[0];
    const close = LOCALES.find((l) => l === language);
    if (close) return close;
  }
  return routing.defaultLocale;
}

const go = (location: string, status: number, cache?: string) =>
  new Response(null, { status, headers: { Location: location, ...(cache ? { "Cache-Control": cache } : {}) } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/(.)\/$/, "$1");
    if (ANDROID_PAGE.test(path)) return go(PLAY_STORE_URL, 308);
    const links = STORE_LINKS[path];
    if (links) {
      const agent = request.headers.get("user-agent") ?? "";
      const to = /android/i.test(agent) ? links.play : /iphone|ipad|ipod|macintosh/i.test(agent) ? links.appStore : new URL("/", url).toString();
      return go(to, 307, "no-store");
    }
    // Carousel Studio's media for TikTok: served from this domain, stored elsewhere.
    if (path.startsWith("/cs-media/")) return fetch(MEDIA + path.slice("/cs-media/".length) + url.search, { method: request.method, headers: request.headers.get("range") ? { range: request.headers.get("range")! } : {} });
    // English has no prefix.
    if (path === "/en" || path.startsWith("/en/")) return go((path.slice(3) || "/") + url.search, 307);
    if (path === "/") {
      const locale = localeOf(request);
      if (locale !== routing.defaultLocale) return go(`/${locale}${url.search}`, 307, "no-store");
    }
    return env.ASSETS.fetch(request);
  },
};
