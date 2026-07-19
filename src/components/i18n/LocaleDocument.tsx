"use client";

import { useLayoutEffect } from "react";

import type { Locale } from "@/lib/i18n";

type LocaleDocumentProps = {
  locale: Locale;
};

export function LocaleDocument({ locale }: LocaleDocumentProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;

    // Keep the viewport root LTR. The Arabic route owns its reading direction
    // through `.arabicSite`; changing the root direction can offset the entire
    // page by the scrollbar width in Chromium on Windows.
    root.dir = "ltr";

    return () => {
      if (root.lang === locale) {
        root.lang = "en";
        root.dir = "ltr";
      }
    };
  }, [locale]);

  return null;
}
