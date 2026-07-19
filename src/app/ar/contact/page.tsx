import type { Metadata } from "next";

import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "تواصلوا مع أهلًا | ترتيب خدمة المطار",
  description:
    "أرسلوا رقم الرحلة وتاريخها والمطار وعدد المسافرين ونوع المساعدة المطلوبة، وسيتواصل معكم فريق أهلًا.",
};

export default function ArabicContactRoute() {
  return <ContactPage locale="ar" />;
}
