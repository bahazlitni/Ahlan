import type { CSSProperties, HTMLAttributes } from "react";
import styles from "./thinking-text.module.css";

interface ThinkingTextProps extends HTMLAttributes<HTMLSpanElement> {
  text?: string;
  duration?: number;
  shimmerWidth?: number;
  baseColor?: string;
  highlightColor?: string;
}

type ThinkingTextStyles = CSSProperties & {
  "--thinking-duration": string;
  "--thinking-shimmer-width": string;
  "--thinking-base-color": string;
  "--thinking-highlight-color": string;
};

export function ThinkingText({
  text = "Thinking...",
  duration = 1.8,
  shimmerWidth = 180,
  baseColor = "#737373",
  highlightColor = "#f5f5f5",
  className = "",
  style,
  ...props
}: ThinkingTextProps) {
  const customStyles: ThinkingTextStyles = {
    "--thinking-duration": `${duration}s`,
    "--thinking-shimmer-width": `${shimmerWidth}px`,
    "--thinking-base-color": baseColor,
    "--thinking-highlight-color": highlightColor,
    ...style,
  };

  return (
    <span
      className={`${styles.thinkingText} ${className}`}
      style={customStyles}
      aria-live="polite"
      {...props}
    >
      {text}
    </span>
  );
}