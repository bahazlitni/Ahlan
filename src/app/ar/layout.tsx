import { LocaleDocument } from "@/components/i18n/LocaleDocument";

export default function ArabicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="arabicSite" lang="ar" dir="rtl">
      <LocaleDocument locale="ar" />
      {children}
    </div>
  );
}
