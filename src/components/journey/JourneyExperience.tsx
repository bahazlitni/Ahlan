"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
} from "react";

import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import { createJourneyTimeline } from "@/lib/journey/journeyTimeline";
import type { JourneyChapter, JourneyFrame } from "@/lib/journey/types";
import { ThinkingText } from "@/components/ui/thinking-text";

import { CinematicScrim } from "./CinematicScrim";
import { EmblemReveal } from "./EmblemReveal";
import { JourneyFrameCanvas } from "./JourneyFrameCanvas";
import { JourneyTypography } from "./JourneyTypography";
import styles from "./journey.module.css";

type JourneyExperienceProps = {
  frames: JourneyFrame[];
  introHoldVh?: number;
  portalMode?: boolean;
  locale?: Locale;
};

type JourneyStyle = CSSProperties & {
  "--journey-height": string;
  "--journey-reduced-height": string;
};

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const smoothstep = (start: number, end: number, value: number) => {
  if (start === end) return value >= end ? 1 : 0;
  const amount = clamp((value - start) / (end - start));
  return amount * amount * (3 - 2 * amount);
};

const damp = (current: number, target: number, smoothing: number, delta: number) =>
  current + (target - current) * (1 - Math.exp(-delta / smoothing));

function chapterVisibility(chapter: JourneyChapter, frame: number) {
  if (!chapter.timing) return 0;

  const enter = smoothstep(
    chapter.timing.enterStart,
    chapter.timing.enterEnd,
    frame,
  );
  const exit = smoothstep(
    chapter.timing.exitStart,
    chapter.timing.exitEnd,
    frame,
  );

  return {
    opacity: enter * (1 - exit),
    enter,
    exit,
  };
}

export function JourneyExperience({
  frames,
  introHoldVh = 0,
  portalMode = false,
  locale = "en",
}: JourneyExperienceProps) {
  const finalFrame = frames.at(-1)?.index ?? 1;
  const chapters = useMemo(
    () => createJourneyTimeline(finalFrame, locale),
    [finalFrame, locale],
  );
  const baseHeight = Math.max(
    760,
    Math.min(1100, Math.round(frames.length * 1.28)),
  );
  const height = baseHeight + introHoldVh;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameCanvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const typographyRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const openingVeilRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<HTMLDivElement>(null);
  const loadingBarRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const frameCanvas = frameCanvasRef.current;
    const typography = typographyRef.current;
    const scrim = scrimRef.current;
    const emblem = emblemRef.current;

    if (
      !section ||
      !stage ||
      !frameCanvas ||
      !typography ||
      !scrim ||
      !emblem ||
      frames.length === 0
    ) {
      return;
    }

    const frameContext = frameCanvas.getContext("2d", { alpha: false });
    if (!frameContext) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 767px)");
    const images: Array<HTMLImageElement | null> = Array(frames.length).fill(null);
    const pending = new Map<number, Promise<void>>();
    const accessOrder = Array<number>(frames.length).fill(0);
    const pinnedFrames = new Set<number>([0, frames.length - 1]);
    const chapterElements = new Map<string, HTMLElement>();
    const keyframeStride = frames.length > 600 ? 24 : 12;

    for (let index = 0; index < frames.length; index += keyframeStride) {
      pinnedFrames.add(index);
    }

    typography
      .querySelectorAll<HTMLElement>("[data-chapter-id]")
      .forEach((element) => {
        const id = element.dataset.chapterId;
        if (id) chapterElements.set(id, element);
      });

    let destroyed = false;
    let animationFrame = 0;
    let idleHandle: number | null = null;
    let idleUsesCallback = false;
    let firstFrameDrawn = false;
    let lastTime = performance.now();
    let lastVisualFrame = -1;
    let lastDirection = "none";
    let accessClock = 0;

    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      compact: compactQuery.matches,
      reducedMotion: reducedMotionQuery.matches,
      targetProgress: 0,
      progress: 0,
      requestedIndex: -1,
      renderedIndex: -1,
      needsFrameDraw: true,
    };

    const updateLoadingProgress = () => {
      if (!loadingBarRef.current) return;
      const criticalCount = Math.min(14, frames.length);
      const criticalLoaded = images
        .slice(0, criticalCount)
        .filter(Boolean).length;
      loadingBarRef.current.style.transform = `scaleX(${criticalLoaded / criticalCount})`;
    };

    const touchFrame = (arrayIndex: number) => {
      accessClock += 1;
      accessOrder[arrayIndex] = accessClock;
    };

    const evictDecodedFrames = () => {
      const cacheLimit = state.compact ? 58 : 112;
      let loadedIndexes = images
        .map((image, index) => (image ? index : -1))
        .filter((index) => index >= 0);

      while (loadedIndexes.length > cacheLimit) {
        const candidate = loadedIndexes
          .filter(
            (index) =>
              !pinnedFrames.has(index) &&
              Math.abs(index - state.requestedIndex) > 8,
          )
          .sort((a, b) => accessOrder[a] - accessOrder[b])[0];

        if (candidate === undefined) break;
        const image = images[candidate];
        images[candidate] = null;
        if (image) image.src = "";
        loadedIndexes = loadedIndexes.filter((index) => index !== candidate);
      }
    };

    const loadFrame = (arrayIndex: number, priority = false) => {
      if (arrayIndex < 0 || arrayIndex >= frames.length || images[arrayIndex]) {
        return Promise.resolve();
      }

      const existing = pending.get(arrayIndex);
      if (existing) return existing;

      const promise = new Promise<void>((resolve) => {
        const image = new Image();
        image.decoding = "async";
        image.fetchPriority = priority ? "high" : "auto";

        image.onload = async () => {
          try {
            await image.decode();
          } catch {
            // A loaded image is still drawable when explicit decoding is unavailable.
          }

          if (!destroyed) {
            images[arrayIndex] = image;
            touchFrame(arrayIndex);
            evictDecodedFrames();
            state.needsFrameDraw = true;
            updateLoadingProgress();
          }
          pending.delete(arrayIndex);
          resolve();
        };

        image.onerror = () => {
          pending.delete(arrayIndex);
          resolve();
        };

        image.src = frames[arrayIndex].src;
      });

      pending.set(arrayIndex, promise);
      return promise;
    };

    const preloadOrder = Array.from(
      new Set([
        ...Array.from({ length: Math.min(14, frames.length) }, (_, index) => index),
        ...Array.from(
          { length: Math.ceil(frames.length / keyframeStride) },
          (_, index) => Math.min(index * keyframeStride, frames.length - 1),
        ),
        ...(state.compact || state.reducedMotion
          ? []
          : frames.map((_, index) => index)),
      ]),
    );
    let preloadCursor = 0;

    const schedulePreload = () => {
      if (destroyed || preloadCursor >= preloadOrder.length) return;

      const runBatch = () => {
        if (destroyed) return;
        const batchSize = state.compact ? 7 : 15;
        const batch: number[] = [];

        while (batch.length < batchSize && preloadCursor < preloadOrder.length) {
          const index = preloadOrder[preloadCursor];
          preloadCursor += 1;
          if (!images[index] && !pending.has(index)) batch.push(index);
        }

        Promise.all(batch.map((index) => loadFrame(index))).finally(schedulePreload);
      };

      if (typeof window.requestIdleCallback === "function") {
        idleUsesCallback = true;
        idleHandle = window.requestIdleCallback(runBatch, { timeout: 1000 });
      } else {
        idleUsesCallback = false;
        idleHandle = window.setTimeout(runBatch, 120);
      }
    };

    const resizeCanvases = () => {
      const bounds = stage.getBoundingClientRect();
      state.compact = compactQuery.matches;
      state.reducedMotion = reducedMotionQuery.matches;
      state.width = Math.max(1, bounds.width);
      state.height = Math.max(1, bounds.height);
      state.dpr = Math.min(
        window.devicePixelRatio || 1,
        state.compact ? 1.25 : 1.75,
      );

      frameCanvas.width = Math.round(state.width * state.dpr);
      frameCanvas.height = Math.round(state.height * state.dpr);

      frameContext.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      frameContext.imageSmoothingEnabled = true;
      frameContext.imageSmoothingQuality = "high";
      state.needsFrameDraw = true;
    };

    const nearestLoadedImage = (target: number) => {
      if (images[target]) {
        touchFrame(target);
        return { image: images[target], index: target };
      }

      for (let distance = 1; distance < frames.length; distance += 1) {
        const previous = target - distance;
        const next = target + distance;
        if (previous >= 0 && images[previous]) {
          touchFrame(previous);
          return { image: images[previous], index: previous };
        }
        if (next < frames.length && images[next]) {
          touchFrame(next);
          return { image: images[next], index: next };
        }
      }

      return null;
    };

    const drawFrame = (target: number) => {
      const loaded = nearestLoadedImage(target);
      if (!loaded?.image) return;

      const image = loaded.image;
      const scale = Math.max(
        state.width / image.naturalWidth,
        state.height / image.naturalHeight,
      );
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const x = (state.width - drawWidth) / 2;
      const y = (state.height - drawHeight) / 2;

      frameContext.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      frameContext.fillStyle = "#050b16";
      frameContext.fillRect(0, 0, state.width, state.height);
      frameContext.drawImage(image, x, y, drawWidth, drawHeight);
      state.renderedIndex = loaded.index;
      state.needsFrameDraw = false;

      if (!firstFrameDrawn) {
        firstFrameDrawn = true;
        posterRef.current?.classList.add(styles.posterHidden);
        loadingRef.current?.classList.add(styles.loaderHidden);
      }
    };

    const updateScrollTarget = () => {
      const bounds = section.getBoundingClientRect();
      const introHoldDistance = state.reducedMotion
        ? 0
        : window.innerHeight * (introHoldVh / 100);
      const distance = Math.max(
        1,
        section.offsetHeight - window.innerHeight - introHoldDistance,
      );
      state.targetProgress = clamp(
        (-bounds.top - introHoldDistance) / distance,
      );
    };

    const updateTypography = (frame: number) => {
      if (Math.abs(frame - lastVisualFrame) < 0.008) return;
      lastVisualFrame = frame;

      let visibleChapter: JourneyChapter | undefined;
      let visibleOpacity = 0;

      for (const chapter of chapters) {
        if (!chapter.title) continue;
        const visibility = chapterVisibility(chapter, frame);
        const element = chapterElements.get(chapter.id);
        if (!visibility || !element) continue;

        const travel = state.reducedMotion
          ? 0
          : (1 - visibility.enter) * 25 - visibility.exit * 12;
        const blur = state.reducedMotion ? 0 : (1 - visibility.enter) * 8;

        element.style.setProperty("--copy-opacity", visibility.opacity.toFixed(4));
        element.style.setProperty("--copy-y", `${travel.toFixed(2)}px`);
        element.style.setProperty("--copy-blur", `${blur.toFixed(2)}px`);
        element.style.setProperty(
          "--copy-tracking",
          `${(0.045 * (1 - visibility.enter)).toFixed(4)}em`,
        );

        if (visibility.opacity > visibleOpacity) {
          visibleOpacity = visibility.opacity;
          visibleChapter = chapter;
        }
      }

      const direction = visibleChapter?.scrimDirection ?? "none";
      if (direction !== lastDirection) {
        scrim.dataset.direction = direction;
        lastDirection = direction;
      }
      scrim.style.setProperty(
        "--scrim-opacity",
        `${visibleChapter ? visibleOpacity * (direction === "center" ? 0.76 : 0.69) : 0}`,
      );

      if (openingVeilRef.current) {
        const opening = (1 - smoothstep(1, 8, frame)) * 0.7;
        openingVeilRef.current.style.opacity = opening.toFixed(3);
      }

      const finalChapter = chapters.find((chapter) => chapter.finalChapter);
      if (finalChapter?.emblemReveal) {
        const reveal = smoothstep(
          finalChapter.emblemReveal.startFrame,
          finalChapter.emblemReveal.endFrame,
          frame,
        );
        emblem.style.setProperty("--emblem-opacity", reveal.toFixed(4));
        emblem.style.setProperty("--emblem-clip", `${100 - reveal * 100}%`);
      }
    };

    const render = (now: number) => {
      if (destroyed) return;

      const delta = Math.min(48, Math.max(1, now - lastTime));
      lastTime = now;
      state.progress = damp(
        state.progress,
        state.targetProgress,
        state.reducedMotion ? 16 : 72,
        delta,
      );

      // Reserve the last part of the scroll distance as a composed final-frame hold.
      const travelProgress = clamp(state.progress / 0.92);
      const framePosition = travelProgress * (frames.length - 1);
      const lowerIndex = Math.floor(framePosition);
      const upperIndex = Math.min(frames.length - 1, lowerIndex + 1);
      const mix = framePosition - lowerIndex;
      const storyFrame =
        frames[lowerIndex].index +
        (frames[upperIndex].index - frames[lowerIndex].index) * mix;
      const targetIndex = Math.round(framePosition);

      if (targetIndex !== state.requestedIndex) {
        state.requestedIndex = targetIndex;
        state.needsFrameDraw = true;
        for (const offset of [0, 1, -1, 2, -2, 4, -4, 8, -8]) {
          void loadFrame(targetIndex + offset, offset === 0);
        }
      }

      if (state.needsFrameDraw || state.renderedIndex !== targetIndex) {
        drawFrame(targetIndex);
      }

      updateTypography(storyFrame);

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = `${clamp(1 - state.progress * 15)}`;
      }

      animationFrame = requestAnimationFrame(render);
    };

    resizeCanvases();
    updateScrollTarget();
    void Promise.all(
      Array.from({ length: Math.min(14, frames.length) }, (_, index) =>
        loadFrame(index, index < 3),
      ),
    ).finally(schedulePreload);

    const resizeObserver = new ResizeObserver(resizeCanvases);
    const handleMediaChange = () => {
      resizeCanvases();
      updateScrollTarget();
    };
    resizeObserver.observe(stage);
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    reducedMotionQuery.addEventListener("change", handleMediaChange);
    compactQuery.addEventListener("change", handleMediaChange);
    animationFrame = requestAnimationFrame(render);

    return () => {
      destroyed = true;
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateScrollTarget);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
      compactQuery.removeEventListener("change", handleMediaChange);
      if (idleHandle !== null) {
        if (idleUsesCallback && typeof window.cancelIdleCallback === "function") {
          window.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
    };
  }, [chapters, frames, introHoldVh]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={cn(
        styles.journey,
        portalMode && styles.portalJourney,
        locale === "ar" && styles.rtlJourney,
      )}
      style={
        {
          "--journey-height": `${height}vh`,
          "--journey-reduced-height": `${baseHeight}vh`,
        } as JourneyStyle
      }
      aria-label={
        locale === "ar"
          ? "تجربة أهلًا VIP عند المغادرة"
          : "The Ahlan VIP departure experience"
      }
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
        <div
          ref={stageRef}
          className={cn(styles.stage, portalMode && styles.portalStage)}
          data-portal-stage={portalMode ? "" : undefined}
        >
          <JourneyFrameCanvas
            ref={frameCanvasRef}
            posterSrc={frames[0].src}
            posterRef={posterRef}
            loadingRef={loadingRef}
            loadingBarRef={loadingBarRef}
            locale={locale}
          />
          <CinematicScrim ref={scrimRef} />
          <div ref={openingVeilRef} className={styles.openingVeil} aria-hidden="true" />

          <div id="journey-start" />
          <JourneyTypography ref={typographyRef} chapters={chapters} />
          <EmblemReveal ref={emblemRef} />

          <div ref={scrollHintRef} className={styles.scrollHint} aria-hidden="true">
            <span>{locale === "ar" ? "مرّروا لمتابعة الرحلة" : "Scroll to follow the journey"}</span>
          </div>

          {portalMode ? (
            <div
              className={styles.portalPrompt}
              data-portal-prompt
              aria-hidden="true"
            >
              <ThinkingText
                className={styles.portalPromptText}
                text={locale === "ar" ? "واصلوا التمرير" : "Keep on scrolling"}
                duration={2.2}
                shimmerWidth={360}
                baseColor="#d9dce3"
                highlightColor="#ffffff"
              />
            </div>
          ) : null}
        </div>
    </section>
  );
}
