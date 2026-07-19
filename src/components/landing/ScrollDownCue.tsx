import styles from "./scroll-down-cue.module.css";

type ScrollDownCueProps = {
  href: string;
  label: string;
};

export function ScrollDownCue({ href, label }: ScrollDownCueProps) {
  return (
    <a className={styles.cue} href={href} aria-label={label}>
      <span className={styles.runway} aria-hidden="true">
        <span className={styles.beacon} />
      </span>
    </a>
  );
}
