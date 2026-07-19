import { forwardRef } from "react";

import styles from "./journey.module.css";

export const EmblemReveal = forwardRef<HTMLDivElement>(
  function EmblemReveal(_, ref) {
    return (
      <div ref={ref} className={styles.emblemReveal} aria-hidden="true">
        <div className={styles.emblemMask}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.finalEmblem}
            src="/logo/golden-emblem.svg"
            alt=""
          />
        </div>
      </div>
    );
  },
);
