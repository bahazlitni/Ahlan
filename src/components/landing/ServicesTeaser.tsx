import Image from "next/image";
import Link from "next/link";

import { ScrollReveal, type RevealVariant } from "@/components/motion/ScrollReveal";
import { localizedPath, type Locale } from "@/lib/i18n";

import styles from "./services-teaser.module.css";

const services = {
  en: [
    {
      slug: "departure",
      title: "Departure",
      description:
        "Meet at the terminal, check-in and baggage support, priority guidance, lounge access, and escort to the gate.",
      image: "/journey/frame_820.webp",
      imageAlt: "An Ahlan guest completing the departure journey at the aircraft",
    },
    {
      slug: "arrival",
      title: "Arrival",
      description:
        "Meet at the aircraft or terminal, immigration and baggage support, then escort to your driver or pickup point.",
      image: "/journey/frame_20.webp",
      imageAlt: "An Ahlan executive car waiting outside the airport terminal",
    },
    {
      slug: "transit",
      title: "Transit",
      description:
        "Meet on arrival, guidance between terminals or gates, lounge access when time allows, and escort to the next flight.",
      image: "/journey/frame_740.webp",
      imageAlt: "An Ahlan concierge guiding a guest through an airport corridor",
    },
  ],
  ar: [
    {
      slug: "departure",
      title: "المغادرة",
      description:
        "نستقبلكم عند مدخل المطار، نساعد في الأمتعة وإنهاء الإجراءات، ونرافقكم إلى الصالة ثم بوابة الصعود.",
      image: "/journey/frame_820.webp",
      imageAlt: "ضيف من أهلًا يُكمل رحلة المغادرة عند باب الطائرة",
    },
    {
      slug: "arrival",
      title: "الوصول",
      description:
        "نلتقي بكم عند أقرب نقطة مسموحة، نرافقكم عبر الجوازات واستلام الأمتعة، ثم إلى السائق أو نقطة الاستقبال.",
      image: "/journey/frame_20.webp",
      imageAlt: "سيارة أهلًا التنفيذية تنتظر خارج مبنى المطار",
    },
    {
      slug: "transit",
      title: "العبور",
      description:
        "نستقبلكم بعد الهبوط، نوجّهكم إلى الرحلة التالية أو الصالة، ونتابع موعد الصعود حتى البوابة.",
      image: "/journey/frame_740.webp",
      imageAlt: "مرافق من أهلًا يرشد ضيفًا عبر ممر المطار",
    },
  ],
} as const;

const teaserCopy = {
  en: {
    title: "Choose the service that matches your flight",
    action: "View service details",
  },
  ar: {
    title: "اختاروا الخدمة المناسبة لرحلتكم",
    action: "تفاصيل الخدمة",
  },
} as const;

type ServicesTeaserProps = {
  locale?: Locale;
};

export function ServicesTeaser({ locale = "en" }: ServicesTeaserProps) {
  const copy = teaserCopy[locale];
  const cardReveals: RevealVariant[] = ["from-start", "rise", "from-end"];

  return (
    <section
      id="services"
      className={styles.services}
      aria-labelledby="services-title"
    >
      <div className={styles.content}>
        <ScrollReveal as="header" className={styles.intro} variant="wipe">
          <h2 id="services-title">{copy.title}</h2>
        </ScrollReveal>

        <div className={styles.serviceGrid}>
          {services[locale].map((service, index) => (
            <ScrollReveal
              className={styles.cardReveal}
              variant={cardReveals[index]}
              delay={index * 100}
              key={service.slug}
            >
              <Link
                className={styles.serviceCard}
                href={localizedPath(`/services/${service.slug}`, locale)}
              >
                <figure className={styles.cardVisual}>
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 760px) calc(100vw - 2.6rem), 31vw"
                  />
                  <span className={styles.imageShade} aria-hidden="true" />
                </figure>

                <div className={styles.cardCopy}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className={styles.cardAction}>{copy.action}</span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
