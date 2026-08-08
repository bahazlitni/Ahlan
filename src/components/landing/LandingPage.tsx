import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import type { Locale } from "@/lib/i18n";

import { HeroExperiencePortal } from "./HeroExperiencePortal";
import {
  ExperienceGallery,
  JourneyCallToAction,
} from "./LandingSections";
import { ServicesTeaser } from "./ServicesTeaser";

type LandingPageProps = {
  locale?: Locale;
};

export function LandingPage({ locale = "en" }: LandingPageProps) {
  return (
    <>
      <SiteNavbar locale={locale} />
      <main>
        <HeroExperiencePortal locale={locale} />
        <ServicesTeaser locale={locale} />
        <ExperienceGallery locale={locale} />
        <JourneyCallToAction locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
