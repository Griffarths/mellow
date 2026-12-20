"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";

// Remembers the language being read, so that the home page ("/") opens in it
// (worker/index.ts reads this cookie). proxy.ts used to set it on Vercel.
export function RememberLocale() {
  const locale = useLocale();
  useEffect(() => {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; samesite=lax`;
  }, [locale]);
  return null;
}
