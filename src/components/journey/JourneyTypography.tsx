import { forwardRef } from "react";

import type { JourneyChapter } from "@/lib/journey/types";

import styles from "./journey.module.css";

type JourneyTypographyProps = {
  chapters: JourneyChapter[];
};

const positionClass: Record<JourneyChapter["textPosition"], string> = {
  "center-left": styles.centerLeft,
  "center-right": styles.centerRight,
  "upper-left": styles.upperLeft,
  "lower-left": styles.lowerLeft,
  "upper-right": styles.upperRight,
  "lower-right": styles.lowerRight,
  center: styles.center,
};

export const JourneyTypography = forwardRef<
  HTMLDivElement,
  JourneyTypographyProps
>(function JourneyTypography({ chapters }, ref) {
  const copyChapters = chapters.filter((chapter) => chapter.title);

  return (
    <>
      <div ref={ref} className={styles.typographyLayer} aria-hidden="true">
        {copyChapters.map((chapter) => {
          const subtitle = Array.isArray(chapter.subtitle)
            ? chapter.subtitle
            : chapter.subtitle
              ? [chapter.subtitle]
              : [];

          return (
            <article
              className={`${styles.chapter} ${positionClass[chapter.textPosition]} ${styles[chapter.alignment]}`}
              data-chapter-id={chapter.id}
              key={chapter.id}
            >
              <div className={styles.copyInner}>
                <div className={styles.titleMask}>
                  <p className={styles.chapterTitle}>{chapter.title}</p>
                </div>
                {subtitle.length ? (
                  <p className={styles.subtitle}>
                    {subtitle.map((line, index) => (
                      <span key={line} style={{ transitionDelay: `${index * 70}ms` }}>
                        {line}
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <ol className={styles.screenReaderStory}>
        {copyChapters.map((chapter) => (
          <li key={chapter.id}>
            <h2>{chapter.title}</h2>
            {chapter.subtitle ? (
              <p>
                {Array.isArray(chapter.subtitle)
                  ? chapter.subtitle.join(" ")
                  : chapter.subtitle}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
});
