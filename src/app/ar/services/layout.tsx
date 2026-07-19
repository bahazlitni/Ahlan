import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";

export default function ArabicServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteNavbar locale="ar" />
      {children}
      <SiteFooter locale="ar" />
    </>
  );
}
