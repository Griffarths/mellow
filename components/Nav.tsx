import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { fullPath } from "@/i18n/paths";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";
import { DOCTOR_PATH } from "@/lib/doctor";
import { typographize } from "@/lib/typography";
import { TOOLS_LABEL, isToolLocale, toolsMenu } from "@/lib/tools";
import { MobileMenu } from "./MobileMenu";
import { NavShell } from "./NavShell";
import { ToolsMenu } from "./ToolsMenu";
import { DownloadButton } from "./DownloadButton";
import { StoreBadges } from "./StoreBadges";

// Black, pink on hover. nav-on-hero: white while the nav is transparent over
// the pink hero (globals.css).
const LINK_CLASS =
  "nav-on-hero whitespace-nowrap text-sm font-semibold text-ink transition hover:text-croix-ink";

// From md: logo, then the menu (the app, for your doctor, the free tools,
// the blog) and on the right a small Android link beside the store badge. Below:
// logo, a download button and a burger (MobileMenu). On the home page
// (overHero) it starts transparent over the hero (NavShell), without the
// download badge or button (nav-cta, globals.css): the hero has its own.
export function Nav({ overHero = false }: { overHero?: boolean } = {}) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const resources = isToolLocale(locale)
    ? toolsMenu(locale).map((tool) => ({
        href: fullPath(locale, tool.path),
        label: tool.navLabel,
        // French: a non-breaking space before "?".
        description: typographize(tool.menuDescription, locale),
      }))
    : [];
  const doctor = DOCTOR_PATH[locale] ?? DOCTOR_PATH.en;

  return (
    <NavShell overHero={overHero}>
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-10">
          <Link
            href="/"
            aria-label={t("homeAriaLabel")}
            className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl"
          >
            <img
              src="/blobs/Fleur1.svg"
              alt=""
              aria-hidden
              className="h-8 w-8 select-none sm:h-9 sm:w-9"
              draggable={false}
            />
            <span className="nav-on-hero transition-colors">Mellow</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex lg:gap-10">
            <Link href="/app" className={LINK_CLASS}>
              {t("app")}
            </Link>
            <Link href={doctor} className={LINK_CLASS}>
              {t("doctor")}
            </Link>
            {isToolLocale(locale) && (
              <ToolsMenu label={TOOLS_LABEL[locale]} items={resources} />
            )}
            <Link href="/blog" className={LINK_CLASS}>
              {t("blog")}
            </Link>
          </div>
        </div>
        {/* The App Store and Google Play badges from a laptop up; on a
            tablet, where they do not fit beside the links, the compact
            download button. Hidden over the home hero until the nav turns
            white (nav-cta). */}
        <div className="nav-cta hidden shrink-0 items-center md:flex">
          <DownloadButton
            label={t("download")}
            appStoreUrl={APP_STORE_URL}
            playStoreUrl={PLAY_STORE_URL}
            className="lg:hidden"
          />
          <StoreBadges className="hidden shrink-0 flex-nowrap gap-2 lg:flex" sizeClass="h-10 w-auto select-none" />
        </div>
        <MobileMenu
          top={[
            { href: fullPath(locale, "/app"), label: t("app") },
            { href: fullPath(locale, doctor), label: t("doctor") },
          ]}
          resourcesTitle={isToolLocale(locale) ? TOOLS_LABEL[locale] : ""}
          resources={resources}
          links={[{ href: fullPath(locale, "/blog"), label: t("blog") }]}
          download={{
            label: t("download"),
            appStoreUrl: APP_STORE_URL,
            playStoreUrl: PLAY_STORE_URL,
          }}
          openLabel={t("menuOpen")}
          closeLabel={t("menuClose")}
          badges={<StoreBadges align="start" sizeClass="h-11 w-auto select-none" />}
        />
      </div>
    </NavShell>
  );
}
