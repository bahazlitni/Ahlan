export type Locale = "en" | "ar";

export const DEFAULT_LOCALE: Locale = "en";

export function isArabic(locale: Locale) {
  return locale === "ar";
}

export function stripLocale(pathname: string) {
  const stripped = pathname.replace(/^\/ar(?=\/|$)/, "");
  return stripped || "/";
}

export function localizedPath(href: string, locale: Locale) {
  if (
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("#")
  ) {
    return href;
  }

  const hashIndex = href.indexOf("#");
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const barePath = stripLocale(path || "/");
  const localized =
    locale === "ar"
      ? barePath === "/"
        ? "/ar"
        : `/ar${barePath}`
      : barePath;

  return `${localized}${hash}`;
}

export function localeFromPathname(pathname: string): Locale {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}
