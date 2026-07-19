import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteNavbar />
      {children}
      <SiteFooter />
    </>
  );
}
