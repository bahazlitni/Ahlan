import type { Metadata } from "next";

import { LandingPage } from "@/components/landing/LandingPage";

export const metadata: Metadata = {
  title: "أهلًا لخدمات المطار في ليبيا",
  description:
    "مرافقة شخصية للمسافرين في المغادرة والوصول والعبور، تشمل الأمتعة والإجراءات والصالة والتوصيل إلى البوابة أو السائق.",
};

export default function ArabicHome() {
  return <LandingPage locale="ar" />;
}
