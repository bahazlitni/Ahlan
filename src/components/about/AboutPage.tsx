import Image from "next/image";
import Link from "next/link";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PageHeader } from "@/components/navigation/PageHeader";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import { localizedPath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "@/app/about/about.module.css";

const aboutCopy = {
  en: {
    header: {
      title: "About Ahlan",
      accent: "",
      description:
        "Ahlan coordinates airport assistance for departures, arrivals and connections. Different team members may handle different stages, with every handover arranged around the passenger.",
      action: "How we work",
    },
    story: {
      title: "A coordinated team from the first meeting point to the final handover.",
      paragraphs: [
        "Most airport stress comes from not knowing what happens next: where to meet, which counter or queue to use, when to leave the lounge, and who is handling the bags.",
        "Before the day of travel, Ahlan confirms the flight, passenger details, meeting point and requested assistance. At the airport, the passenger may meet several Ahlan team members: reception, document control, lounge and boarding staff each handle the stage that belongs to them.",
        "Every handover is coordinated, so the passenger knows who is assisting them and what happens next. The service continues to the boarding point, connecting flight, driver or designated host. If a step depends on airport approval, we confirm that before travel.",
      ],
    },
    purpose: {
      imageAlt: "An Ahlan concierge carefully assisting a guest with travel documents",
      title: "Local knowledge, clear responsibility.",
      paragraphs: [
        "Ahlan is based in Libya and built for passengers who want airport arrangements explained and handled by a local team.",
        "We work with solo travellers, families, companies, official guests, groups, elderly passengers and travellers who need mobility support. The plan changes with the traveller; the standard of attention does not.",
      ],
    },
    principles: {
      title: "How we work",
      description:
        "The route and meeting point are agreed before the passenger arrives. During the service, the team coordinates every handover so responsibility remains clear when the staff member changes.",
      items: [
        {
          title: "Confirm the plan",
          description:
            "We verify the flight, passenger count, requested assistance and meeting point before the service begins.",
        },
        {
          title: "Coordinate every stage",
          description:
            "Each team member handles their stage and briefs the colleague responsible for the next handover.",
        },
        {
          title: "Explain the next step",
          description:
            "The passenger knows where to go, what document is needed and when it is time to move.",
        },
        {
          title: "Complete the handover",
          description:
            "We remain until the final permitted point: the gate, connecting flight, driver or receiving host.",
        },
      ],
    },
    journeys: {
      title: "Choose the journey you need help with",
      items: [
        {
          slug: "departure",
          title: "Departure",
          route: "Terminal meeting point to boarding gate",
        },
        {
          slug: "arrival",
          title: "Arrival",
          route: "Aircraft or terminal meeting point to driver",
        },
        {
          slug: "transit",
          title: "Transit",
          route: "Arrival gate to connecting flight",
        },
      ],
    },
    cta: {
      title: "Tell us about the flight and the passenger.",
      action: "Contact us",
    },
  },
  ar: {
    header: {
      title: "عن أهلًا",
      accent: "",
      description:
        "تقدّم أهلًا مساعدة منسّقة للمسافرين في المغادرة والوصول والعبور. قد يتغيّر الموظف من مرحلة إلى أخرى، بينما يبقى الفريق متابعًا للمسار وكل عملية تسليم.",
      action: "كيف نعمل",
    },
    story: {
      title: "فريق يعمل بتنسيق واحد من نقطة اللقاء إلى التسليم الأخير.",
      paragraphs: [
        "يبدأ ضغط المطار غالبًا من سؤال بسيط: ما الخطوة التالية؟ أين نقطة اللقاء؟ أي صف نختار؟ ومتى نغادر الصالة؟",
        "قبل موعد السفر، نراجع رقم الرحلة وبيانات المسافرين ونوع المساعدة المطلوبة، ونثبت نقطة اللقاء. وخلال الرحلة قد يلتقي المسافر بأكثر من موظف من أهلًا؛ موظفة الاستقبال تراجع الوثائق، ومرافق آخر يتابع التفتيش، وفريق الصالة أو الصعود يتولى المرحلة التالية.",
        "ننسّق كل انتقال بين أعضاء الفريق، حتى يعرف المسافر دائمًا من يتابع معه وما الخطوة التالية. وتستمر الخدمة حتى بوابة الصعود أو الرحلة التالية أو السائق أو الشخص المستقبِل. وإذا ارتبطت خطوة بموافقة المطار، نوضح ذلك قبل الموعد.",
      ],
    },
    purpose: {
      imageAlt: "موظفة من أهلًا تساعد ضيفًا في مراجعة وثائق السفر",
      title: "معرفة بالمطار ومسؤولية واضحة.",
      paragraphs: [
        "انطلقت أهلًا في ليبيا لتقدّم للمسافر فريقًا يعرف إجراءات المطار وينسّقها معه، بدل أن يواجه كل خطوة لوحده.",
        "نخدم المسافرين بمفردهم والعائلات والشركات والوفود وكبار السن ومن يحتاجون إلى مساعدة في الحركة. تختلف الخطة من مسافر إلى آخر، أما وضوح الخدمة فلا يتغير.",
      ],
    },
    principles: {
      title: "كيف نعمل",
      description:
        "نتفق على المسار ونقطة اللقاء قبل وصول المسافر. وخلال الخدمة ينسّق الفريق كل عملية تسليم، فلا تنقطع المتابعة عندما يتغيّر الموظف.",
      items: [
        {
          title: "نثبت الخطة قبل الموعد",
          description: "نراجع الرحلة وعدد المسافرين والخدمات المطلوبة ومكان اللقاء قبل بدء الخدمة.",
        },
        {
          title: "ننسّق كل مرحلة",
          description: "يتولى كل موظف مرحلته، وينقل التفاصيل إلى الزميل المسؤول عن الخطوة التالية.",
        },
        {
          title: "نشرح الخطوة التالية",
          description: "يعرف المسافر إلى أين يتجه، وما الوثيقة المطلوبة، ومتى يحين وقت الانتقال.",
        },
        {
          title: "نؤكد التسليم الأخير",
          description: "نبقى حتى آخر نقطة مسموحة: البوابة أو الرحلة التالية أو السائق أو الشخص المستقبِل.",
        },
      ],
    },
    journeys: {
      title: "اختاروا نوع الرحلة التي تحتاجون فيها إلى المساعدة",
      items: [
        {
          slug: "departure",
          title: "المغادرة",
          route: "من نقطة اللقاء في المطار إلى بوابة الصعود",
        },
        {
          slug: "arrival",
          title: "الوصول",
          route: "من الطائرة أو الصالة إلى السائق",
        },
        {
          slug: "transit",
          title: "العبور",
          route: "من بوابة الوصول إلى الرحلة التالية",
        },
      ],
    },
    cta: {
      title: "أرسلوا لنا تفاصيل الرحلة واحتياجات المسافر.",
      action: "تواصلوا معنا",
    },
  },
} as const;

type AboutPageProps = {
  locale?: Locale;
};

export function AboutPage({ locale = "en" }: AboutPageProps) {
  const copy = aboutCopy[locale];

  return (
    <>
      <SiteNavbar locale={locale} />
      <main className={cn(styles.page, locale === "ar" && styles.rtl)}>
        <PageHeader
          id="top"
          title={copy.header.title}
          accent={copy.header.accent}
          description={copy.header.description}
          action={{ href: "#our-story", label: copy.header.action }}
          locale={locale}
        />

        <section
          id="our-story"
          className={styles.storySection}
          aria-labelledby="story-title"
        >
          <ScrollReveal className={styles.storyGrid} variant="wipe">
            <header className={styles.storyHeading}>
              <h2 id="story-title">{copy.story.title}</h2>
            </header>

            <div className={styles.storyCopy}>
              {copy.story.paragraphs.map((paragraph, index) => (
                <p className={index === 0 ? styles.storyLead : undefined} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollReveal>

        </section>

        <section className={styles.purposeSection} aria-labelledby="purpose-title">
          <ScrollReveal
            as="figure"
            className={styles.purposeVisual}
            variant="from-start"
          >
            <Image
              src="/journey/frame_340.webp"
              alt={copy.purpose.imageAlt}
              width={1280}
              height={720}
              sizes="(max-width: 900px) calc(100vw - 2.6rem), 52vw"
            />
          </ScrollReveal>

          <ScrollReveal
            className={styles.purposeCopy}
            variant="from-end"
            delay={120}
          >
            <h2 id="purpose-title">{copy.purpose.title}</h2>
            {copy.purpose.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </ScrollReveal>
        </section>

        <section
          className={styles.principlesSection}
          aria-labelledby="principles-title"
        >
          <ScrollReveal
            as="header"
            className={styles.principlesHeader}
            variant="wipe"
          >
            <h2 id="principles-title">{copy.principles.title}</h2>
            <p>{copy.principles.description}</p>
          </ScrollReveal>

          <ol className={styles.principlesGrid}>
            {copy.principles.items.map((principle, index) => (
              <ScrollReveal
                as="li"
                variant="rise"
                delay={index * 90}
                key={principle.title}
              >
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </ScrollReveal>
            ))}
          </ol>
        </section>

        <section className={styles.journeysSection} aria-labelledby="journeys-title">
          <ScrollReveal
            as="header"
            className={styles.journeysHeader}
            variant="focus"
          >
            <h2 id="journeys-title">{copy.journeys.title}</h2>
          </ScrollReveal>

          <div className={styles.journeyLinks}>
            {copy.journeys.items.map((journey, index) => (
              <ScrollReveal
                className={styles.journeyReveal}
                variant={index === 0 ? "from-start" : index === 1 ? "rise" : "from-end"}
                delay={index * 90}
                key={journey.slug}
              >
                <Link href={localizedPath(`/services/${journey.slug}`, locale)}>
                  <span className={styles.journeyTitle}>
                    <strong>{journey.title}</strong>
                  </span>
                  <span className={styles.journeyRoute}>{journey.route}</span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection} aria-labelledby="about-cta-title">
          <ScrollReveal className={styles.ctaCopy} variant="from-start">
            <h2 id="about-cta-title">{copy.cta.title}</h2>
          </ScrollReveal>
          <ScrollReveal
            className={styles.ctaActionReveal}
            variant="from-end"
            delay={120}
          >
            <Link
              href={localizedPath("/contact", locale)}
              className={styles.ctaAction}
            >
              {copy.cta.action}
            </Link>
          </ScrollReveal>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
