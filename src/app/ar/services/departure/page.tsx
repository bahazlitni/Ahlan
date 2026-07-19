import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { arabicServiceJourneys } from "@/lib/services/serviceJourneys.ar";

export const metadata: Metadata = {
  title: "خدمات المغادرة | أهلًا لخدمات المطار",
  description:
    "استقبال عند مدخل المطار، ومساعدة في إنهاء الإجراءات والأمتعة والوثائق، ثم المرافقة إلى الصالة وبوابة الصعود.",
};

export default function ArabicDepartureServicesPage() {
  return (
    <ServiceJourneyPage journey={arabicServiceJourneys.departure} locale="ar" />
  );
}
