import Link from "next/link";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { localizedPath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "./site-footer.module.css";

const footerCopy = {
  en: {
    homeLabel: "Ahlan home",
    description:
      "Departure, arrival and transit assistance in Libya, arranged around the passenger and flight.",
    explore: "Pages",
    experience: "The experience",
    about: "About Ahlan",
    departure: "Departure services",
    arrival: "Arrival services",
    transit: "Transit services",
    contact: "Contact",
    location: "Tripoli, Libya",
    copyright: "© 2026 Ahlan Airport Services",
    credit: "Designed by Baha Zlitni",
    language: "English · العربية",
    languageLabel: "View the website in Arabic",
  },
  ar: {
    homeLabel: "الصفحة الرئيسية لأهلًا",
    description:
      "خدمات للمغادرة والوصول والعبور في ليبيا، نرتبها بحسب الرحلة واحتياجات المسافر.",
    explore: "الصفحات",
    experience: "تجربة أهلًا",
    about: "عن أهلًا",
    departure: "خدمات المغادرة",
    arrival: "خدمات الوصول",
    transit: "خدمات العبور",
    contact: "تواصل معنا",
    location: "طرابلس، ليبيا",
    copyright: "© 2026 أهلًا لخدمات المطار",
    credit: "Designed by Baha Zlitni",
    language: "العربية · English",
    languageLabel: "View the website in English",
  },
} as const;

type SiteFooterProps = {
  locale?: Locale;
};

export function SiteFooter({ locale = "en" }: SiteFooterProps) {
  const copy = footerCopy[locale];
  const targetLocale: Locale = locale === "ar" ? "en" : "ar";

  return (
    <footer className={cn(styles.footer, locale === "ar" && styles.rtl)}>
      <ScrollReveal className={styles.footerMain} variant="fade">
        <div className={styles.footerBrand}>
          <Link href={localizedPath("/", locale)} aria-label={copy.homeLabel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/golden-full.svg"
              alt={locale === "ar" ? "أهلًا لخدمات المطار" : "Ahlan Airport Services"}
              width="210"
              height="92"
            />
          </Link>
          <p>{copy.description}</p>
        </div>

        <nav className={styles.footerLinks} aria-label={copy.explore}>
          <span>{copy.explore}</span>
          <Link href={localizedPath("/#journey", locale)}>{copy.experience}</Link>
          <Link href={localizedPath("/about", locale)}>{copy.about}</Link>
          <Link href={localizedPath("/services/departure", locale)}>
            {copy.departure}
          </Link>
          <Link href={localizedPath("/services/arrival", locale)}>
            {copy.arrival}
          </Link>
          <Link href={localizedPath("/services/transit", locale)}>
            {copy.transit}
          </Link>
          <Link href={localizedPath("/contact", locale)}>{copy.contact}</Link>
        </nav>

        <address className={styles.footerContact}>
          <span>{copy.contact}</span>
          <a href="mailto:concierge@ahlan.ly" dir="ltr">
            concierge@ahlan.ly
          </a>
          <p>{copy.location}</p>
        </address>
      </ScrollReveal>

      <div className={styles.footerBottom}>
        <span className={styles.footerCredits}>
          <span>{copy.copyright}</span>
          <span>{copy.credit}</span>
        </span>
        <Link
          href={localizedPath("/", targetLocale)}
          aria-label={copy.languageLabel}
          lang={targetLocale}
        >
          {copy.language}
        </Link>
      </div>
    </footer>
  );
}
