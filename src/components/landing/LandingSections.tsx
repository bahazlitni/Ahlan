import Link from "next/link";

import {
  CircularGallery,
  type GalleryItem,
} from "@/components/ui/circular-gallery-2";
import { CelestialResonance } from "@/components/ui/celestial-resonance";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { localizedPath, type Locale } from "@/lib/i18n";

import { ParticleCanvas } from "./ParticleCanvas";
import { ScrollDownCue } from "./ScrollDownCue";
import styles from "./landing.module.css";

const galleryItems: Record<Locale, GalleryItem[]> = {
  en: [
    { image: "/journey/frame_20.webp", text: "Private transfer" },
    { image: "/journey/frame_80.webp", text: "Personal welcome" },
    { image: "/journey/frame_130.webp", text: "Baggage assistance" },
    { image: "/journey/frame_220.webp", text: "Personal escort" },
    { image: "/journey/frame_340.webp", text: "Document assistance" },
    { image: "/journey/frame_530.webp", text: "VIP lounge access" },
  ],
  ar: [
    { image: "/journey/frame_20.webp", text: "توصيل خاص" },
    { image: "/journey/frame_80.webp", text: "استقبال شخصي" },
    { image: "/journey/frame_130.webp", text: "مساعدة الأمتعة" },
    { image: "/journey/frame_220.webp", text: "مرافقة شخصية" },
    { image: "/journey/frame_340.webp", text: "مساعدة المستندات" },
    { image: "/journey/frame_530.webp", text: "دخول صالة VIP" },
  ],
};

const landingCopy = {
  en: {
    heroTitle: "The art of",
    heroAccent: "traveling.",
    heroDescription:
      "From the terminal entrance to the boarding gate—and from the aircraft door to your driver—Ahlan coordinates baggage, documents, airport procedures, lounge access, and every handover in between.",
    discover: "Discover",
    contact: "Contact us",
    scrollLabel: "Scroll to the departure experience",
    galleryTitle: "A closer look at",
    galleryAccent: "the service.",
    galleryDescription:
      "A typical departure includes a terminal welcome, help with luggage and documents, time in the lounge, and an escort when boarding begins.",
    galleryLabel: "Ahlan services gallery. Drag horizontally or scroll to explore.",
    drag: "Drag or scroll",
    ctaTitle: "Planning an",
    ctaAccent: "upcoming flight?",
    ctaDescription:
      "When you contact us, include the flight number, date, airport, number of passengers, and the assistance you need. We will confirm what is available and where the Ahlan team will meet you.",
    request: "Contact us",
  },
  ar: {
    heroTitle: "فنّ السفر",
    heroAccent: "يبدأ من المطار.",
    heroDescription:
      "من مدخل المطار إلى بوابة الصعود، ومن باب الطائرة إلى السائق عند الوصول، ينسّق فريق أهلًا الأمتعة والوثائق والإجراءات والصالة وكل عملية تسليم بين مرحلة وأخرى.",
    discover: "اكتشفوا",
    contact: "تواصلوا معنا",
    scrollLabel: "انتقلوا إلى تجربة المغادرة",
    galleryTitle: "هكذا تسير",
    galleryAccent: "الخدمة.",
    galleryDescription:
      "نبدأ بالاستقبال عند المطار، ثم الأمتعة والوثائق، فالاستراحة في الصالة، وننهي الرحلة بمرافقتكم إلى بوابة الصعود.",
    galleryLabel: "معرض خدمات أهلًا. اسحبوا أفقيًا أو مرّروا لاستكشاف الصور.",
    drag: "اسحبوا أو مرّروا",
    ctaTitle: "هل لديكم",
    ctaAccent: "رحلة قريبة؟",
    ctaDescription:
      "عند التواصل معنا، زوّدونا برقم الرحلة وتاريخها والمطار وعدد المسافرين ونوع المساعدة المطلوبة. نؤكد لكم الخدمة المتاحة ونقطة لقاء فريق أهلًا بكم.",
    request: "تواصلوا معنا",
  },
} as const;

type LocalizedSectionProps = {
  locale?: Locale;
};

type LandingHeroProps = LocalizedSectionProps & {
  scrollTarget?: string;
};

export function LandingHero({
  scrollTarget = "#journey",
  locale = "en",
}: LandingHeroProps) {
  const copy = landingCopy[locale];

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.particleLayer}>
        <ParticleCanvas />
      </div>
      <div className={styles.heroWash} aria-hidden="true" />

      <ScrollReveal className={styles.heroCopy} variant="focus" delay={80}>
        <h1 id="hero-title">
          {copy.heroTitle}
          <em>{copy.heroAccent}</em>
        </h1>
        <span>{copy.heroDescription}</span>
        <div className={styles.heroActions}>
          <a className={styles.heroPrimaryAction} href={scrollTarget}>
            {copy.discover}
          </a>
          <Link
            className={styles.heroSecondaryAction}
            href={localizedPath("/contact", locale)}
          >
            {copy.contact}
          </Link>
        </div>
      </ScrollReveal>

      <ScrollDownCue href={scrollTarget} label={copy.scrollLabel} />
    </section>
  );
}

export function ExperienceGallery({ locale = "en" }: LocalizedSectionProps) {
  const copy = landingCopy[locale];
  const items = galleryItems[locale];

  return (
    <section id="gallery" className={styles.gallery} aria-labelledby="gallery-title">
      <ScrollReveal as="header" className={styles.galleryIntro} variant="wipe">
        <h2 id="gallery-title">
          {copy.galleryTitle} <em>{copy.galleryAccent}</em>
        </h2>
        <span>{copy.galleryDescription}</span>
      </ScrollReveal>

      <div className={styles.celestialResonanceStage}>
        <CelestialResonance className={styles.celestialResonanceCanvas} />
      </div>

      <ScrollReveal className={styles.galleryStage} variant="scale" delay={120}>
        <CircularGallery
          items={items}
          bend={3}
          borderRadius={0.045}
          scrollSpeed={1.8}
          scrollEase={0.045}
          className={styles.galleryCanvas}
          aria-label={copy.galleryLabel}
        />
      </ScrollReveal>

      <ScrollReveal
        className={styles.galleryInstruction}
        variant="fade"
        delay={220}
        aria-hidden="true"
      >
        <span>{copy.drag}</span>
      </ScrollReveal>

      <ul className={styles.galleryA11y}>
        {items.map((item) => (
          <li key={item.text}>{item.text}</li>
        ))}
      </ul>
    </section>
  );
}

export function JourneyCallToAction({ locale = "en" }: LocalizedSectionProps) {
  const copy = landingCopy[locale];

  return (
    <section id="contact" className={styles.cta} aria-labelledby="cta-title">
      <div className={styles.ctaInner}>
        <div className={styles.ctaLayout}>
          <ScrollReveal className={styles.ctaCopy} variant="from-start">
            <h2 id="cta-title">
              {copy.ctaTitle} <em>{copy.ctaAccent}</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal
            className={styles.ctaDetails}
            variant="from-end"
            delay={120}
          >
            <p>{copy.ctaDescription}</p>
            <div className={styles.ctaActions}>
              <Link
                className={styles.primaryAction}
                href={localizedPath("/contact", locale)}
              >
                {copy.request}
              </Link>
              <a className={styles.secondaryAction} href="mailto:concierge@ahlan.ly">
                concierge@ahlan.ly
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
