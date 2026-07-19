import { ContactForm } from "@/components/contact/ContactForm";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PageHeader } from "@/components/navigation/PageHeader";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "./contact.module.css";

const contactCopy = {
  en: {
    headerTitle: "Contact Ahlan",
    headerAccent: "",
    headerDescription:
      "For a booking or enquiry, send the flight number, date, airport, passenger count and the assistance required. We will contact you to confirm the service and meeting point.",
    headerAction: "Go to the request form",
    asideTitle: "Concierge contact details",
    asideIntro:
      "Use the details below for a new request, an existing booking or an urgent change to today’s travel.",
    call: "Call",
    email: "Email",
    visit: "Visit",
    airport: "Tripoli International Airport",
    city: "Tripoli, Libya",
    desk: "Concierge desk",
    availability: "Every day · 24 hours",
    urgent:
      "For journeys within the next 24 hours, calling is the fastest way to reach us.",
  },
  ar: {
    headerTitle: "تواصلوا مع أهلًا",
    headerAccent: "",
    headerDescription:
      "للحجز أو الاستفسار، أرسلوا رقم الرحلة والتاريخ والمطار وعدد المسافرين ونوع المساعدة المطلوبة. نتواصل معكم لتأكيد الخدمة ونقطة اللقاء.",
    headerAction: "الانتقال إلى نموذج الطلب",
    asideTitle: "بيانات التواصل مع فريق أهلًا",
    asideIntro:
      "استخدموا البيانات التالية لطلب جديد أو متابعة حجز قائم أو تعديل عاجل يخص رحلة اليوم.",
    call: "اتصلوا",
    email: "البريد الإلكتروني",
    visit: "زورونا",
    airport: "مطار طرابلس الدولي",
    city: "طرابلس، ليبيا",
    desk: "مكتب خدمة الضيوف",
    availability: "يوميًا · على مدار 24 ساعة",
    urgent:
      "للرحلات التي تبدأ خلال 24 ساعة، يبقى الاتصال الهاتفي أسرع وسيلة للوصول إلينا.",
  },
} as const;

type ContactPageProps = {
  locale?: Locale;
};

export function ContactPage({ locale = "en" }: ContactPageProps) {
  const copy = contactCopy[locale];

  return (
    <>
      <SiteNavbar locale={locale} />
      <main className={cn(styles.page, locale === "ar" && styles.rtl)}>
        <PageHeader
          id="top"
          title={copy.headerTitle}
          accent={copy.headerAccent}
          description={copy.headerDescription}
          action={{ href: "#contact-form", label: copy.headerAction }}
          locale={locale}
        />

        <section
          id="contact-form"
          className={styles.contactSection}
          aria-labelledby="contact-form-title"
        >
          <div className={styles.contactGrid}>
            <ScrollReveal
              as="aside"
              className={styles.contactAside}
              variant="from-start"
            >
              <h2>{copy.asideTitle}</h2>
              <p className={styles.asideIntro}>{copy.asideIntro}</p>

              <dl className={styles.contactDetails}>
                <div>
                  <dt>{copy.call}</dt>
                  <dd>
                    <a href="tel:+218910000000" dir="ltr">
                      +218 91 000 0000
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{copy.email}</dt>
                  <dd>
                    <a href="mailto:concierge@ahlan.ly" dir="ltr">
                      concierge@ahlan.ly
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{copy.visit}</dt>
                  <dd>
                    {copy.airport}
                    <br />
                    {copy.city}
                  </dd>
                </div>
                <div>
                  <dt>{copy.desk}</dt>
                  <dd>{copy.availability}</dd>
                </div>
              </dl>

              <div className={styles.assistanceNote}>
                <p>{copy.urgent}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              className={styles.formReveal}
              variant="from-end"
              delay={120}
            >
              <ContactForm locale={locale} />
            </ScrollReveal>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
