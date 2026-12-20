import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import NotFound from "../not-found";

export const metadata: Metadata = { robots: { index: false } };

// Static export: one "page not found" per language (out/fr/404.html…).
export default async function NotFoundPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <NotFound />;
}
