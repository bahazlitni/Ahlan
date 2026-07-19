import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "./page-header.module.css";

type PageHeaderProps = {
  id?: string;
  title: string;
  accent?: string;
  description: string;
  action?: {
    href: string;
    label: string;
  };
  locale?: Locale;
};

export function PageHeader({
  id = "page-header",
  title,
  accent,
  description,
  action,
  locale = "en",
}: PageHeaderProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      className={cn(styles.pageHeader, locale === "ar" && styles.rtl)}
      aria-labelledby={titleId}
    >
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.titleGroup}>
            <h1 id={titleId}>
              <span className={styles.primaryTitle}>{title}</span>
              {accent ? <em className={styles.accentTitle}>{accent}</em> : null}
            </h1>
          </div>

          <div className={styles.summary}>
            <p>{description}</p>
            {action ? (
              <a href={action.href} className={styles.action}>
                {action.label}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
