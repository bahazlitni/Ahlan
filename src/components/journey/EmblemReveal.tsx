import { cn } from "@/lib/utils";

import styles from "./journey.module.css";

type EmblemRevealProps = {
  visible: boolean;
  endLine: string;
  replayVisible: boolean;
  replayLabel: string;
  onReplay: () => void;
};

export function EmblemReveal({
  visible,
  endLine,
  replayVisible,
  replayLabel,
  onReplay,
}: EmblemRevealProps) {
  return (
    <div
      className={cn(
        styles.emblemReveal,
        visible && styles.emblemRevealVisible,
      )}
    >
      <div className={styles.emblemVisual} aria-hidden="true">
        <div className={styles.emblemMask}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.finalEmblem}
            src="/logo/golden-emblem.svg"
            alt=""
          />
        </div>
        <p className={styles.endLine}>{endLine}</p>
      </div>

      {replayVisible ? (
        <button
          type="button"
          className={styles.replayButton}
          onClick={onReplay}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 1 0-2.34 5.66M20 5v6h-6" />
          </svg>
          <span>{replayLabel}</span>
        </button>
      ) : null}
    </div>
  );
}
