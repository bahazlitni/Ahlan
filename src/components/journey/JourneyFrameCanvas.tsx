import { forwardRef, type RefObject } from "react";

import type { Locale } from "@/lib/i18n";

import styles from "./journey.module.css";

type JourneyFrameCanvasProps = {
  posterSrc: string;
  posterRef: RefObject<HTMLImageElement | null>;
  loadingRef: RefObject<HTMLDivElement | null>;
  loadingBarRef: RefObject<HTMLSpanElement | null>;
  locale?: Locale;
};

export const JourneyFrameCanvas = forwardRef<
  HTMLCanvasElement,
  JourneyFrameCanvasProps
>(function JourneyFrameCanvas(
  { posterSrc, posterRef, loadingRef, loadingBarRef, locale = "en" },
  ref,
) {
  return (
    <div className={styles.filmLayer} aria-hidden="true">
      {/* One real image gives the page an immediate poster while the canvas warms up. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        className={styles.poster}
        src={posterSrc}
        alt=""
        fetchPriority="high"
      />
      <canvas ref={ref} className={styles.frameCanvas} />
      <div ref={loadingRef} className={styles.loader}>
        <span className={styles.loaderLabel}>
          {locale === "ar" ? "نُحضّر تجربة مغادرتكم" : "Preparing your departure"}
        </span>
        <span className={styles.loaderTrack}>
          <span ref={loadingBarRef} className={styles.loaderBar} />
        </span>
      </div>
    </div>
  );
});
