import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteNavbar } from "@/components/navigation/SiteNavbar";
import { discoverJourneyFrames } from "@/lib/journey/discoverJourneyFrames";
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

export async function LandingPage({ locale = "en" }: LandingPageProps) {
  const frames = await discoverJourneyFrames();

  return (
    <>
      <SiteNavbar locale={locale} />
      <main>
        <HeroExperiencePortal frames={frames} locale={locale} />
        <ServicesTeaser locale={locale} />
        <ExperienceGallery locale={locale} />
        <JourneyCallToAction locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
