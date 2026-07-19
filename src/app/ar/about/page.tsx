import type { Metadata } from "next";

import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "عن أهلًا | مساعدة شخصية في المطار",
  description:
    "تنسّق أهلًا فريق العمل والإجراءات وعمليات التسليم خلال خدمات المغادرة والوصول والعبور داخل المطار.",
};

export default function ArabicAboutRoute() {
  return <AboutPage locale="ar" />;
}
