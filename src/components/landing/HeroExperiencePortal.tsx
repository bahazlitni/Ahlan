"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

import { JourneyExperience } from "@/components/journey/JourneyExperience";
import type { JourneyFrame } from "@/lib/journey/types";
import type { Locale } from "@/lib/i18n";

import { LandingHero } from "./LandingSections";
import styles from "./hero-experience-portal.module.css";

const REVEAL_DISTANCE_VH = 100;

type HeroExperiencePortalProps = {
  frames: JourneyFrame[];
  locale?: Locale;
};

type PortalStyle = CSSProperties & {
  "--portal-reveal-distance": string;
  "--portal-progress": number;
};

export function HeroExperiencePortal({
  frames,
  locale = "en",
}: HeroExperiencePortalProps) {
  const portalRef = useRef<HTMLDivElement>(null);
  const heroSurfaceRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const portal = portalRef.current;
    const heroSurface = heroSurfaceRef.current;
    if (portal) portal.dataset.portalEffect = "entered";
    const experienceStage = portal?.querySelector<HTMLElement>(
      "[data-portal-stage]",
    );
    const portalPrompt = portal?.querySelector<HTMLElement>(
      "[data-portal-prompt]",
    );

    if (!portal || !heroSurface || !experienceStage) return;

    let cancelled = false;
    let cleanupAnimation = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;

        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        portal.dataset.portalReady = "true";

        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: portal,
              start: "top top",
              end: () => `+=${window.innerHeight * (REVEAL_DISTANCE_VH / 100)}`,
              scrub: 0.35,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const progress = self.progress;
                portal.style.setProperty("--portal-progress", progress.toFixed(4));

                if (progress >= 0.999) {
                  experienceStage.dataset.revealComplete = "true";
                } else {
                  experienceStage.removeAttribute("data-reveal-complete");
                }
              },
            },
          });

          timeline.fromTo(
            experienceStage,
            {
              clipPath: "circle(0vmax at 50% 50%)",
              WebkitClipPath: "circle(0vmax at 50% 50%)",
            },
            {
              clipPath: "circle(150vmax at 50% 50%)",
              WebkitClipPath: "circle(150vmax at 50% 50%)",
              duration: 1,
              ease: "none",
            },
            0,
          );

          timeline.fromTo(
            heroSurface,
            { scale: 1 },
            { scale: 1.025, duration: 1, ease: "none" },
            0,
          );

          if (portalPrompt) {
            timeline.fromTo(
              portalPrompt,
              { autoAlpha: 0, scale: 0.975 },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.18,
                ease: "power1.out",
              },
              0.08,
            );
            timeline.to(
              portalPrompt,
              {
                autoAlpha: 0,
                scale: 1.02,
                duration: 0.2,
                ease: "power1.in",
              },
              0.72,
            );
          }

          return () => {
            timeline.kill();
            experienceStage.removeAttribute("data-reveal-complete");
            portal.style.removeProperty("--portal-progress");
          };
        });

        cleanupAnimation = () => media.revert();
        ScrollTrigger.refresh();
      })
      .catch(() => {
        if (cancelled) return;
        portal.dataset.portalFallback = "true";
        experienceStage.style.clipPath = "none";
        experienceStage.style.setProperty("-webkit-clip-path", "none");
      });

    return () => {
      cancelled = true;
      cleanupAnimation();
      portal.removeAttribute("data-portal-fallback");
      portal.removeAttribute("data-portal-ready");
      portal.removeAttribute("data-portal-effect");
      experienceStage.removeAttribute("data-reveal-complete");
    };
  }, []);

  return (
    <div
      ref={portalRef}
      className={styles.portal}
      style={
        {
          "--portal-reveal-distance": `${REVEAL_DISTANCE_VH}svh`,
          "--portal-progress": 0,
        } as PortalStyle
      }
    >
      <div className={styles.heroPinTrack}>
        <div ref={heroSurfaceRef} className={styles.heroSurface}>
          <LandingHero scrollTarget="#experience-reveal-complete" locale={locale} />
        </div>
      </div>

      <span
        id="experience-reveal-complete"
        className={styles.revealCompleteAnchor}
        aria-hidden="true"
      />

      <div className={styles.experienceLayer}>
        <JourneyExperience
          frames={frames}
          introHoldVh={REVEAL_DISTANCE_VH}
          portalMode
          locale={locale}
        />
      </div>
    </div>
  );
}
