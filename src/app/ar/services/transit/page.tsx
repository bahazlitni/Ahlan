import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { arabicServiceJourneys } from "@/lib/services/serviceJourneys.ar";

export const metadata: Metadata = {
  title: "خدمات العبور | أهلًا لخدمات المطار",
  description:
    "مساعدة بين الرحلات المتصلة تشمل تأكيد البوابة ومسار التحويل وإجراءات الصالة والانتظار في صالة الضيافة والمرافقة إلى الرحلة التالية.",
};

export default function ArabicTransitServicesPage() {
  return <ServiceJourneyPage journey={arabicServiceJourneys.transit} locale="ar" />;
}
