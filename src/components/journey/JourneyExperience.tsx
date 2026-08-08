"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import AntigravityVideo from "@/components/ui/AntigravityVideo";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { EmblemReveal } from "./EmblemReveal";
import styles from "./journey.module.css";

type JourneyExperienceProps = {
  locale?: Locale;
};

const cueWindows = [
  { id: "welcome", start: 0.45, end: 4.1 },
  { id: "handover", start: 6.55, end: 13.85 },
  { id: "details", start: 15.2, end: 22.1 },
  { id: "smoother-way", start: 23.15, end: 30.35 },
  { id: "time-returned", start: 31.35, end: 38.9 },
  { id: "right-moment", start: 39.9, end: 45.35 },
  { id: "final-step", start: 46.25, end: 50.45 },
  { id: "fly", start: 51.3, end: 54.3 },
  { id: "brand", start: 54.3, end: Number.POSITIVE_INFINITY },
] as const;

type CueId = (typeof cueWindows)[number]["id"];
type CopyCueId = Exclude<CueId, "brand">;

type CueCopy = {
  title: string;
  subtitle?: string;
};

type JourneyCopy = {
  label: string;
  description: string;
  cues: Record<CopyCueId, CueCopy>;
  endLine: string;
  replay: string;
};

const journeyCopy: Record<Locale, JourneyCopy> = {
  en: {
    label: "Ahlan departure journey",
    description:
      "A cinematic Ahlan departure journey from terminal arrival to takeoff.",
    cues: {
      welcome: {
        title: "Welcome to Ahlan",
        subtitle: "We have been expecting you.",
      },
      handover: {
        title: "The weight leaves your hands",
        subtitle:
          "From this moment, there is less to carry—and less to think about.",
      },
      details: {
        title: "The details are ours",
        subtitle: "Documents and formalities, handled with quiet precision.",
      },
      "smoother-way": {
        title: "A smoother way through",
        subtitle: "Guided forward, with every step already prepared.",
      },
      "time-returned": {
        title: "Your time is yours again",
        subtitle:
          "Settle in. Refresh. We will keep watch over everything else.",
      },
      "right-moment": {
        title: "When it is time, we are there",
        subtitle: "No clock to watch. No moment to miss.",
      },
      "final-step": {
        title: "With you to the final step",
        subtitle: "Our care continues until you are on board.",
      },
      fly: {
        title: "All that remains is to fly",
      },
    },
    endLine: "Every departure, beautifully handled.",
    replay: "Replay",
  },
  ar: {
    label: "رحلة المغادرة مع أهلاً",
    description:
      "رحلة سينمائية مع أهلاً، من الوصول إلى مبنى المطار حتى إقلاع الطائرة.",
    cues: {
      welcome: {
        title: "مرحباً بكم في أهلاً",
        subtitle: "كنّا بانتظاركم.",
      },
      handover: {
        title: "نحمل عنكم العبء",
        subtitle: "من هذه اللحظة، يخفّ ما تحملونه ويصفو بالكم.",
      },
      details: {
        title: "التفاصيل مسؤوليتنا",
        subtitle: "الوثائق والإجراءات، ننجزها بهدوء ودقة.",
      },
      "smoother-way": {
        title: "طريق أكثر سلاسة",
        subtitle: "نرافقكم، وكل خطوة معدّة مسبقاً.",
      },
      "time-returned": {
        title: "وقتكم يعود إليكم",
        subtitle: "استريحوا. انتعشوا. ونحن نتولى كل ما سواه.",
      },
      "right-moment": {
        title: "حين يحين الوقت، نكون معكم",
        subtitle: "لا ساعة تراقبونها. ولا لحظة تفوتكم.",
      },
      "final-step": {
        title: "معكم حتى الخطوة الأخيرة",
        subtitle: "تستمر عنايتنا حتى تكونوا على متن الطائرة.",
      },
      fly: {
        title: "لم يبقَ سوى أن تحلّقوا",
      },
    },
    endLine: "كل رحلة مغادرة، نتولى تفاصيلها بإتقان.",
    replay: "إعادة المشاهدة",
  },
};

export function JourneyExperience({ locale = "en" }: JourneyExperienceProps) {
  const copy = journeyCopy[locale];
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeCueRef = useRef<CueId | null>(null);
  const endedRef = useRef(false);
  const [activeCueId, setActiveCueId] = useState<CueId | null>(null);
  const [hasEnded, setHasEnded] = useState(false);
  const [replayVisible, setReplayVisible] = useState(false);

  const showCue = useCallback((nextCueId: CueId | null) => {
    if (activeCueRef.current === nextCueId) return;
    activeCueRef.current = nextCueId;
    setActiveCueId(nextCueId);
  }, []);

  const handleTimeChange = useCallback(
    (currentTime: number) => {
      if (currentTime < 54.3 && endedRef.current) {
        endedRef.current = false;
        setHasEnded(false);
        setReplayVisible(false);
      }

      const activeCue = cueWindows.find(
        (cue) => currentTime >= cue.start && currentTime < cue.end,
      );
      showCue(activeCue?.id ?? null);
    },
    [showCue],
  );

  const handleEnded = useCallback(() => {
    endedRef.current = true;
    setHasEnded(true);
    showCue("brand");
  }, [showCue]);

  useEffect(() => {
    if (!hasEnded) return;
    const revealTimer = window.setTimeout(() => {
      setReplayVisible(true);
    }, 650);

    return () => window.clearTimeout(revealTimer);
  }, [hasEnded]);

  const handleReplay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    endedRef.current = false;
    setHasEnded(false);
    setReplayVisible(false);
    showCue(null);
    video.currentTime = 0;
    void video.play().catch(() => {
      endedRef.current = true;
      setHasEnded(true);
      showCue("brand");
    });
  }, [showCue]);

  return (
    <section
      id="journey"
      className={cn(styles.journey, locale === "ar" && styles.rtlJourney)}
      aria-labelledby="journey-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <h2 id="journey-title" className={styles.sectionTitle}>
        {copy.label}
      </h2>

      <AntigravityVideo
        ref={videoRef}
        className={styles.videoEffect}
        src="/ahlan-departure-journey.mp4"
        width={1680}
        muted
        poster="/journey/frame_1.webp"
        preload="metadata"
        description={copy.description}
        onTimeChange={handleTimeChange}
        onEnded={handleEnded}
      >
        <div
          className={cn(
            styles.scrim,
            activeCueId && activeCueId !== "brand" && styles.scrimVisible,
            activeCueId === "brand" && styles.scrimDisabled,
          )}
          aria-hidden="true"
        />

        <div className={styles.typographyLayer}>
          {cueWindows.map((cue) => {
            if (cue.id === "brand") return null;
            const cueCopy = copy.cues[cue.id];

            return (
              <article
                aria-hidden="true"
                className={cn(
                  styles.chapter,
                  cue.id === "fly" && styles.centerChapter,
                  activeCueId === cue.id && styles.chapterVisible,
                )}
                key={cue.id}
              >
                <div className={styles.copyInner}>
                  <p className={styles.chapterTitle}>{cueCopy.title}</p>
                  {cueCopy.subtitle ? (
                    <p className={styles.subtitle}>{cueCopy.subtitle}</p>
                  ) : null}
                </div>
              </article>
            );
          })}

          <EmblemReveal
            visible={activeCueId === "brand"}
            endLine={copy.endLine}
            replayVisible={replayVisible}
            replayLabel={copy.replay}
            onReplay={handleReplay}
          />
        </div>
      </AntigravityVideo>

      <ol className={styles.screenReaderStory}>
        {cueWindows.map((cue) => {
          if (cue.id === "brand") {
            return (
              <li key={cue.id}>
                <h3>Ahlan</h3>
                <p>{copy.endLine}</p>
              </li>
            );
          }

          const cueCopy = copy.cues[cue.id];
          return (
            <li key={cue.id}>
              <h3>{cueCopy.title}</h3>
              {cueCopy.subtitle ? <p>{cueCopy.subtitle}</p> : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
