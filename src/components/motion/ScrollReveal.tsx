"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

export type RevealVariant =
  | "rise"
  | "fade"
  | "from-start"
  | "from-end"
  | "focus"
  | "scale"
  | "wipe";

type RevealElement =
  | "div"
  | "section"
  | "header"
  | "aside"
  | "article"
  | "li"
  | "nav"
  | "figure"
  | "p";

type RevealStyle = CSSProperties & {
  "--reveal-delay"?: string;
  "--reveal-distance"?: string;
};

type ScrollRevealProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  as?: RevealElement;
  children: ReactNode;
  delay?: number;
  distance?: string;
  variant?: RevealVariant;
};

const revealCallbacks = new WeakMap<Element, () => void>();
const revealFallbacks = new Map<Element, () => void>();
let revealObserver: IntersectionObserver | null = null;
let fallbackFrame = 0;
let fallbackListenersActive = false;

function elementIsNearViewport(element: Element) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

  return rect.top <= viewportHeight * 0.92 && rect.bottom >= viewportHeight * 0.08;
}

function removeFallbackListenersIfIdle() {
  if (revealFallbacks.size > 0 || !fallbackListenersActive) return;

  window.removeEventListener("scroll", scheduleFallbackCheck);
  window.removeEventListener("resize", scheduleFallbackCheck);
  window.removeEventListener("pageshow", scheduleFallbackCheck);
  fallbackListenersActive = false;
}

function runFallbackCheck() {
  fallbackFrame = 0;

  for (const [element, reveal] of revealFallbacks) {
    if (elementIsNearViewport(element)) reveal();
  }

  removeFallbackListenersIfIdle();
}

function scheduleFallbackCheck() {
  if (fallbackFrame) return;
  fallbackFrame = window.requestAnimationFrame(runFallbackCheck);
}

function registerFallback(element: Element, reveal: () => void) {
  revealFallbacks.set(element, reveal);

  if (!fallbackListenersActive) {
    window.addEventListener("scroll", scheduleFallbackCheck, { passive: true });
    window.addEventListener("resize", scheduleFallbackCheck, { passive: true });
    window.addEventListener("pageshow", scheduleFallbackCheck, { passive: true });
    fallbackListenersActive = true;
  }

  scheduleFallbackCheck();
}

function getRevealObserver() {
  if (
    revealObserver ||
    typeof window === "undefined" ||
    !("IntersectionObserver" in window)
  ) {
    return revealObserver;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealCallbacks.get(entry.target)?.();
        revealCallbacks.delete(entry.target);
        revealObserver?.unobserve(entry.target);
      }
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.14,
    },
  );

  return revealObserver;
}

export function ScrollReveal({
  as = "div",
  children,
  delay = 0,
  distance,
  style,
  variant = "rise",
  ...props
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLElement>(null);
  const setElementRef = useCallback((element: HTMLElement | null) => {
    elementRef.current = element;
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reveal = () => {
      element.dataset.revealed = "true";
      revealCallbacks.delete(element);
      revealFallbacks.delete(element);
      revealObserver?.unobserve(element);
      removeFallbackListenersIfIdle();
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal();
      return;
    }

    const observer = getRevealObserver();
    if (!observer) {
      reveal();
      return;
    }

    element.dataset.revealPending = "true";
    revealCallbacks.set(element, reveal);
    observer.observe(element);
    registerFallback(element, reveal);

    return () => {
      revealCallbacks.delete(element);
      revealFallbacks.delete(element);
      observer.unobserve(element);
      removeFallbackListenersIfIdle();
    };
  }, []);

  const revealStyle: RevealStyle = {
    ...style,
    "--reveal-delay": `${Math.max(0, delay)}ms`,
    ...(distance ? { "--reveal-distance": distance } : {}),
  };

  const revealProps = {
    ...props,
    ref: setElementRef,
    style: revealStyle,
    "data-reveal": variant,
  };

  switch (as) {
    case "section":
      return <section {...revealProps}>{children}</section>;
    case "header":
      return <header {...revealProps}>{children}</header>;
    case "aside":
      return <aside {...revealProps}>{children}</aside>;
    case "article":
      return <article {...revealProps}>{children}</article>;
    case "li":
      return <li {...revealProps}>{children}</li>;
    case "nav":
      return <nav {...revealProps}>{children}</nav>;
    case "figure":
      return <figure {...revealProps}>{children}</figure>;
    case "p":
      return <p {...revealProps}>{children}</p>;
    default:
      return <div {...revealProps}>{children}</div>;
  }
}
