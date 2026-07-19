import { forwardRef } from "react";

import styles from "./journey.module.css";

export const CinematicScrim = forwardRef<HTMLDivElement>(
  function CinematicScrim(_, ref) {
    return (
      <div
        ref={ref}
        className={styles.scrim}
        data-direction="none"
        aria-hidden="true"
      />
    );
  },
);
