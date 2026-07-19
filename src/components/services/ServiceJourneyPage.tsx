import Image from "next/image";
import Link from "next/link";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PageHeader } from "@/components/navigation/PageHeader";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { ServiceJourney } from "@/lib/services/serviceJourneys";
import { cn } from "@/lib/utils";

import styles from "./service-journey.module.css";

const pageCopy = {
  en: {
    follow: "See the service steps",
    switcherAria: "Airport service journeys",
    choose: "Other services",
    itinerary: "On this page",
    routeLabel: "service route",
    includedTitle: "What is included",
    bookingTitle: "Ready to arrange this service?",
    bookingDescription:
      "When you contact us, include the flight details and passenger requirements. We will confirm availability, the meeting point and the service plan.",
    request: "Contact us",
  },
  ar: {
    follow: "شاهدوا خطوات الخدمة",
    switcherAria: "مسارات خدمات المطار",
    choose: "خدمات أخرى",
    itinerary: "محتوى الصفحة",
    routeLabel: "مسار الخدمة",
    includedTitle: "ما الذي تشملُه الخدمة؟",
    bookingTitle: "هل تريدون ترتيب هذه الخدمة؟",
    bookingDescription:
      "عند التواصل معنا، زوّدونا بتفاصيل الرحلة واحتياجات المسافرين. نؤكد لكم التوفّر ونقطة اللقاء وخطوات الخدمة.",
    request: "تواصلوا معنا",
  },
} as const;

const serviceNavigation = {
  en: [
    { slug: "departure", label: "Departure" },
    { slug: "arrival", label: "Arrival" },
    { slug: "transit", label: "Transit" },
  ],
  ar: [
    { slug: "departure", label: "المغادرة" },
    { slug: "arrival", label: "الوصول" },
    { slug: "transit", label: "العبور" },
  ],
} as const;

type ServiceJourneyPageProps = {
  journey: ServiceJourney;
  locale?: Locale;
};

export function ServiceJourneyPage({
  journey,
  locale = "en",
}: ServiceJourneyPageProps) {
  const copy = pageCopy[locale];
  const journeyTitleId = `${journey.slug}-journey-title`;

  return (
    <main
      className={cn(
        styles.page,
        styles[journey.slug],
        locale === "ar" && styles.rtl,
      )}
    >
      <PageHeader
        id={`${journey.slug}-header`}
        title={journey.headerTitle}
        accent={journey.headerAccent}
        description={journey.headerDescription}
        action={{ href: "#service-journey", label: copy.follow }}
        locale={locale}
      />

      <nav className={styles.serviceSwitcher} aria-label={copy.switcherAria}>
        <ScrollReveal
          className={styles.serviceSwitcherInner}
          variant="fade"
        >
          <span className={styles.switcherLabel}>{copy.choose}</span>
          <div className={styles.switcherLinks}>
            {serviceNavigation[locale].map((service) => {
              const isCurrent = service.slug === journey.slug;

              return (
                <Link
                  key={service.slug}
                  href={localizedPath(`/services/${service.slug}`, locale)}
                  className={cn(isCurrent && styles.switcherActive)}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  <span>{service.label}</span>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </nav>

      <section
        id="service-journey"
        className={styles.journeySection}
        aria-labelledby={journeyTitleId}
      >
        <ScrollReveal className={styles.overview} variant="wipe">
          <div className={styles.overviewCopy}>
            <h2 id={journeyTitleId}>{journey.overviewTitle}</h2>
          </div>
          <p className={styles.overviewDescription}>
            {journey.overviewDescription}
          </p>
        </ScrollReveal>

        <ScrollReveal
          className={styles.routeMap}
          aria-label={`${journey.label} ${copy.routeLabel}`}
          variant="fade"
          delay={120}
        >
          {journey.route.map((point, index) => (
            <div className={styles.routePoint} key={point}>
              <span className={styles.routeNumber}>0{index + 1}</span>
              <span className={styles.routeName}>{point}</span>
              {index < journey.route.length - 1 ? (
                <span className={styles.routeLine} aria-hidden="true">
                  <i />
                </span>
              ) : null}
            </div>
          ))}
        </ScrollReveal>

        <div className={styles.journeyLayout}>
          <ScrollReveal
            as="aside"
            className={styles.journeyRail}
            aria-label={copy.itinerary}
            variant="from-start"
          >
            <p>{copy.itinerary}</p>
            <ol>
              {journey.steps.map((step, index) => (
                <li key={step.title}>
                  <a href={`#${journey.slug}-step-${index + 1}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {step.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className={styles.railSignature} aria-hidden="true">
              <span />
              <Image src="/logo/golden-mini.svg" alt="" width={26} height={26} />
            </div>
          </ScrollReveal>

          <ol className={styles.steps}>
            {journey.steps.map((step, index) => (
              <ScrollReveal
                as="li"
                id={`${journey.slug}-step-${index + 1}`}
                className={styles.step}
                variant={index % 2 === 0 ? "from-start" : "from-end"}
                key={step.title}
              >
                <article className={styles.stepCard}>
                  <figure className={styles.stepVisual}>
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      width={1280}
                      height={720}
                      sizes="(max-width: 760px) calc(100vw - 2.5rem), (max-width: 1120px) 54vw, 42vw"
                    />
                    <span className={styles.imageVeil} aria-hidden="true" />
                  </figure>

                  <div className={styles.stepContent}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <ul>
                      {step.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.includedSection}
        aria-labelledby={`${journey.slug}-included-title`}
      >
        <ScrollReveal className={styles.includedHeading} variant="wipe">
          <h2 id={`${journey.slug}-included-title`}>{copy.includedTitle}</h2>
        </ScrollReveal>

        <ol className={styles.includedList}>
          {journey.included.map((item, index) => (
            <ScrollReveal
              as="li"
              variant="rise"
              delay={(index % 4) * 70}
              key={item}
            >
              <p>{item}</p>
            </ScrollReveal>
          ))}
        </ol>

        <ScrollReveal
          as="p"
          className={styles.availabilityNote}
          variant="fade"
          delay={180}
        >
          {journey.availabilityNote}
        </ScrollReveal>
      </section>

      <section
        className={styles.tailoredSection}
        aria-labelledby={`${journey.slug}-tailored-title`}
      >
        <ScrollReveal
          as="header"
          className={styles.tailoredHeader}
          variant="wipe"
        >
          <h2 id={`${journey.slug}-tailored-title`}>{journey.tailoredTitle}</h2>
          <p>{journey.tailoredDescription}</p>
        </ScrollReveal>

        <div className={styles.tailoredGrid}>
          {journey.tailoredOptions.map((option, index) => (
            <ScrollReveal
              as="article"
              variant="rise"
              delay={index * 100}
              key={option.number}
            >
              <h3>{option.title}</h3>
              <p>{option.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section
        className={styles.bookingSection}
        aria-labelledby={`${journey.slug}-booking-title`}
      >
        <ScrollReveal className={styles.bookingCopy} variant="from-start">
          <h2 id={`${journey.slug}-booking-title`}>{copy.bookingTitle}</h2>
          <p>{copy.bookingDescription}</p>
        </ScrollReveal>
        <ScrollReveal
          className={styles.bookingActions}
          variant="from-end"
          delay={120}
        >
          <Link
            href={localizedPath("/contact", locale)}
            className={styles.primaryAction}
          >
            {copy.request}
          </Link>
          <Link
            href={localizedPath(`/services/${journey.nextJourney.slug}`, locale)}
            className={styles.nextAction}
          >
            {journey.nextJourney.label}
          </Link>
        </ScrollReveal>
      </section>
    </main>
  );
}
