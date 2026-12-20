import { LOCALES, routing } from "./routing";

// Paths handed to client components are written in full in the page's data,
// where Google reads them as addresses: without the language prefix it would
// try /blog/<german-slug>, which doesn't exist. fullPath() on the server,
// barePath() in the component, for the Link and router of next-intl, which
// add the prefix themselves.
export function fullPath(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function barePath(path: string) {
  const [, first] = path.split("/");
  if (!(LOCALES as readonly string[]).includes(first)) return path;
  return path.slice(first.length + 1) || "/";
}
