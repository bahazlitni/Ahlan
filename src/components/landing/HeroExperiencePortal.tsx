"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { JourneyExperience } from "@/components/journey/JourneyExperience";
import type { Locale } from "@/lib/i18n";

import { LandingHero } from "./LandingSections";
import styles from "./hero-experience-portal.module.css";

type HeroExperiencePortalProps = {
  locale?: Locale;
};

type PortalStyle = CSSProperties & {
  "--portal-progress": number;
};

export function HeroExperiencePortal({
  locale = "en",
}: HeroExperiencePortalProps) {
  const portalRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const heroSurfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const portal = portalRef.current;
    const heroTrack = heroTrackRef.current;
    const heroSurface = heroSurfaceRef.current;
    if (!portal || !heroTrack || !heroSurface) return;

    let animationFrame = 0;

    const updateProgress = () => {
      animationFrame = 0;
      const navbar = document.querySelector<HTMLElement>("[data-site-navbar]");
      const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;
      const portalTop = window.scrollY + portal.getBoundingClientRect().top;
      const travel = Math.max(
        1,
        heroTrack.offsetHeight - heroSurface.offsetHeight,
      );
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - (portalTop - navbarHeight)) / travel),
      );

      portal.style.setProperty("--portal-progress", progress.toFixed(4));
    };

    const requestProgressUpdate = () => {
      if (animationFrame) return;
      animationFrame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", requestProgressUpdate, { passive: true });
    window.addEventListener("resize", requestProgressUpdate, { passive: true });

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", requestProgressUpdate);
      window.removeEventListener("resize", requestProgressUpdate);
      portal.style.removeProperty("--portal-progress");
    };
  }, []);

  return (
    <div
      ref={portalRef}
      className={styles.portal}
      style={{ "--portal-progress": 0 } as PortalStyle}
    >
      <div ref={heroTrackRef} className={styles.heroPinTrack}>
        <div ref={heroSurfaceRef} className={styles.heroSurface}>
          <LandingHero scrollTarget="#journey" locale={locale} />
        </div>
      </div>

      <div className={styles.experienceLayer}>
        <JourneyExperience locale={locale} />
      </div>
    </div>
  );
}
