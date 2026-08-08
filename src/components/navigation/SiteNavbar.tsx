"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

import { useNavbarHidden } from "@/layout/navbar-visibility";
import {
  localizedPath,
  stripLocale,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "./site-navbar.module.css";

const navCopy = {
  en: {
    services: "Services",
    experience: "The experience",
    about: "About",
    contact: "Contact",
    home: "Home",
    primaryLabel: "Primary navigation",
    mobileLabel: "Mobile navigation",
    servicesLabel: "Services",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    switchLanguage: "Switch to Arabic",
    language: "العربية",
  },
  ar: {
    services: "الخدمات",
    experience: "تجربة أهلًا",
    about: "من نحن",
    contact: "تواصل معنا",
    home: "الرئيسية",
    primaryLabel: "التنقل الرئيسي",
    mobileLabel: "قائمة التنقل",
    servicesLabel: "الخدمات",
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    switchLanguage: "Switch to English",
    language: "English",
  },
} as const;

const servicesCopy = {
  en: [
    {
      slug: "departure",
      label: "Departure",
      description: "Check-in, baggage, lounge and gate escort",
    },
    {
      slug: "arrival",
      label: "Arrival",
      description: "Immigration, baggage reclaim and driver handover",
    },
    {
      slug: "transit",
      label: "Transit",
      description: "Transfer guidance, lounge and the next gate",
    },
  ],
  ar: [
    {
      slug: "departure",
      label: "المغادرة",
      description: "إنهاء الإجراءات والأمتعة والصالة ثم بوابة الصعود",
    },
    {
      slug: "arrival",
      label: "الوصول",
      description: "الجوازات واستلام الأمتعة ثم التسليم إلى السائق",
    },
    {
      slug: "transit",
      label: "العبور",
      description: "الانتقال بين الرحلتين والصالة ثم البوابة التالية",
    },
  ],
} as const;

type SiteNavbarProps = {
  locale?: Locale;
};

export function SiteNavbar({ locale = "en" }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDetailsElement>(null);
  const navbarHidden = useNavbarHidden();
  const copy = navCopy[locale];
  const services = servicesCopy[locale];
  const barePathname = stripLocale(pathname);
  const servicesAreActive = barePathname.startsWith("/services");
  const targetLocale: Locale = locale === "ar" ? "en" : "ar";

  const closeMenus = () => {
    servicesMenuRef.current?.removeAttribute("open");
    setMobileOpen(false);
  };

  const handleServicesBlur = (event: FocusEvent<HTMLDetailsElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      servicesMenuRef.current?.removeAttribute("open");
    }
  };

  const handleEscape = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") closeMenus();
  };

  const handleVisibilityTransitionEnd = () => {
    if (navbarHidden) closeMenus();
  };

  return (
    <header
      data-site-navbar
      className={cn(
        styles.siteNavbar,
        navbarHidden && styles.siteNavbarHidden,
        locale === "ar" && styles.rtl,
      )}
      aria-hidden={navbarHidden || undefined}
      inert={navbarHidden}
      onKeyDown={handleEscape}
      onTransitionEnd={handleVisibilityTransitionEnd}
    >
      <Link
        href={localizedPath("/", locale)}
        className={styles.brand}
        aria-label={locale === "ar" ? "الصفحة الرئيسية لأهلًا" : "Ahlan home"}
        onClick={closeMenus}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/golden-emblem.svg" alt="Ahlan" width="142" height="40" />
      </Link>

      <nav className={styles.desktopLinks} aria-label={copy.primaryLabel}>
        <details
          ref={servicesMenuRef}
          className={styles.servicesMenu}
          onBlur={handleServicesBlur}
        >
          <summary
            className={servicesAreActive ? styles.activeTrigger : undefined}
            aria-current={servicesAreActive ? "page" : undefined}
          >
            {copy.services}
            <span className={styles.chevron} aria-hidden="true" />
          </summary>

          <div
            id="services-navigation"
            className={styles.servicesDropdown}
            aria-label={copy.servicesLabel}
          >
            {services.map((service) => {
              const servicePath = `/services/${service.slug}`;
              const isCurrent = barePathname === servicePath;

              return (
                <Link
                  href={localizedPath(servicePath, locale)}
                  key={service.slug}
                  className={isCurrent ? styles.activeService : undefined}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={closeMenus}
                >
                  <span className={styles.serviceCopy}>
                    <strong>{service.label}</strong>
                    <small>{service.description}</small>
                  </span>
                </Link>
              );
            })}
          </div>
        </details>

        <Link href={localizedPath("/#journey", locale)}>{copy.experience}</Link>
        <Link
          href={localizedPath("/about", locale)}
          aria-current={barePathname === "/about" ? "page" : undefined}
        >
          {copy.about}
        </Link>
        <Link
          href={localizedPath("/contact", locale)}
          aria-current={barePathname === "/contact" ? "page" : undefined}
        >
          {copy.contact}
        </Link>
      </nav>

      <div className={styles.navMeta}>
        <Link
          href={localizedPath(pathname, targetLocale)}
          className={styles.languageButton}
          aria-label={copy.switchLanguage}
          lang={targetLocale}
          dir={targetLocale === "ar" ? "rtl" : "ltr"}
          onClick={closeMenus}
        >
          {copy.language}
        </Link>
        <button
          type="button"
          className={styles.menuToggle}
          aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          className={styles.mobileNavigation}
          aria-label={copy.mobileLabel}
        >
          <div className={styles.mobilePrimaryLinks}>
            <Link
              href={localizedPath("/", locale)}
              aria-current={barePathname === "/" ? "page" : undefined}
              onClick={closeMenus}
            >
              {copy.home}
            </Link>
            <Link href={localizedPath("/#journey", locale)} onClick={closeMenus}>
              {copy.experience}
            </Link>
            <Link
              href={localizedPath("/about", locale)}
              aria-current={barePathname === "/about" ? "page" : undefined}
              onClick={closeMenus}
            >
              {copy.about}
            </Link>
            <Link
              href={localizedPath("/contact", locale)}
              aria-current={barePathname === "/contact" ? "page" : undefined}
              onClick={closeMenus}
            >
              {copy.contact}
            </Link>
          </div>

          <div className={styles.mobileServices}>
            <p>{copy.services}</p>
            {services.map((service) => {
              const servicePath = `/services/${service.slug}`;

              return (
                <Link
                  href={localizedPath(servicePath, locale)}
                  key={service.slug}
                  aria-current={barePathname === servicePath ? "page" : undefined}
                  onClick={closeMenus}
                >
                  <strong>{service.label}</strong>
                  <span>{service.description}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
