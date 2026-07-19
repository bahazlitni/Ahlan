import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { arabicServiceJourneys } from "@/lib/services/serviceJourneys.ar";

export const metadata: Metadata = {
  title: "خدمات الوصول | أهلًا لخدمات المطار",
  description:
    "استقبال عند أقرب نقطة مسموحة، ومرافقة في الجوازات والجمارك، ومساعدة في استلام الأمتعة حتى الوصول إلى السائق أو المستقبِل.",
};

export default function ArabicArrivalServicesPage() {
  return <ServiceJourneyPage journey={arabicServiceJourneys.arrival} locale="ar" />;
}
