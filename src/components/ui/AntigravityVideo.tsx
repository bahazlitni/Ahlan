"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";

import { useNavbarVisibility } from "@/layout/navbar-visibility";
import { cn } from "@/lib/utils";

const PLAYBACK_VISIBILITY_THRESHOLD = 2 / 3;

export interface AntigravityVideoProps {
  className?: string;
  src: string;
  width?: number;
  muted?: boolean;
  description: string;
  poster?: string;
  preload?: "none" | "metadata" | "auto";
  children?: ReactNode;
  onTimeChange?: (currentTime: number, duration: number) => void;
  onEnded?: () => void;
}

const AntigravityVideo = forwardRef<HTMLVideoElement, AntigravityVideoProps>(
  function AntigravityVideo(
    {
      className,
      src,
      width,
      description,
      muted = true,
      poster,
      preload = "metadata",
      children,
      onTimeChange,
      onEnded,
    },
    forwardedRef,
  ) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const observerTargetRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const instanceId = useId();
  const { hideNavbar, showNavbar } = useNavbarVisibility();

  const setVideoRef = useCallback(
    (video: HTMLVideoElement | null) => {
      videoRef.current = video;
      if (typeof forwardedRef === "function") {
        forwardedRef(video);
      } else if (forwardedRef) {
        forwardedRef.current = video;
      }
    },
    [forwardedRef],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const observerTarget = observerTargetRef.current;
    const outer = outerRef.current;
    const video = videoRef.current;
    if (!section || !observerTarget || !outer || !video) return;

    const clamp = (value: number, minimum: number, maximum: number) =>
      Math.max(minimum, Math.min(maximum, value));
    const lerp = (start: number, end: number, amount: number) =>
      start + (end - start) * amount;
    const easeOutCubic = (amount: number) => 1 - Math.pow(1 - amount, 3);

    let scrollFrame = 0;
    let progressFrame = 0;
    let isVisibleEnoughToPlay = false;
    let hasEnded = false;
    const visibilitySourceId = `antigravity-video:${instanceId}`;

    const reportTime = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      onTimeChange?.(video.currentTime, duration);
    };

    const stopProgressLoop = () => {
      if (!progressFrame) return;
      cancelAnimationFrame(progressFrame);
      progressFrame = 0;
    };

    const reportWhilePlaying = () => {
      reportTime();
      if (!video.paused && !video.ended) {
        progressFrame = requestAnimationFrame(reportWhilePlaying);
      } else {
        progressFrame = 0;
      }
    };

    const handlePlaying = () => {
      hideNavbar(visibilitySourceId);
      stopProgressLoop();
      reportWhilePlaying();
    };

    const handlePause = () => {
      showNavbar(visibilitySourceId);
      stopProgressLoop();
      reportTime();
    };

    const handleEnded = () => {
      hasEnded = true;
      showNavbar(visibilitySourceId);
      stopProgressLoop();
      reportTime();
      onEnded?.();
    };

    const handleMediaUnavailable = () => {
      hasEnded = false;
      showNavbar(visibilitySourceId);
      stopProgressLoop();
    };

    const updatePlayback = () => {
      const shouldPlay =
        isVisibleEnoughToPlay &&
        document.visibilityState === "visible" &&
        !hasEnded;

      if (!shouldPlay) {
        video.pause();
        showNavbar(visibilitySourceId);
        return;
      }

      void video.play().catch(() => {
        // Autoplay can still be denied by a user agent. The paused frame remains usable.
        showNavbar(visibilitySourceId);
      });
    };

    const handleSeeked = () => {
      if (!Number.isFinite(video.duration) || video.currentTime < video.duration - 0.08) {
        hasEnded = false;
      }
      reportTime();
      updatePlayback();
    };

    const updateAntigravityEffect = () => {
      const viewportHeight = window.innerHeight;
      const bounds = section.getBoundingClientRect();
      const progress = clamp(
        (viewportHeight - bounds.top) / (viewportHeight * 1.4),
        0,
        1,
      );
      const easedProgress = easeOutCubic(progress);
      const scale = lerp(0.72, 1, easedProgress);
      const translateY = lerp(40, 0, easedProgress);
      const opacity = lerp(0, 1, easeOutCubic(Math.min(progress * 1.5, 1)));
      const parallaxY = -(progress - 0.5) * 30;

      outer.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      outer.style.opacity = String(opacity);
      outer.style.boxShadow = "none";
      video.style.transform = `scale(1.08) translateY(${parallaxY}px)`;
    };

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateAntigravityEffect();
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleEnoughToPlay =
          entry.isIntersecting &&
          entry.intersectionRatio >= PLAYBACK_VISIBILITY_THRESHOLD;
        updatePlayback();
      },
      { threshold: [0, PLAYBACK_VISIBILITY_THRESHOLD, 1] },
    );

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleMediaUnavailable);
    video.addEventListener("emptied", handleMediaUnavailable);
    video.addEventListener("loadedmetadata", reportTime);
    video.addEventListener("timeupdate", reportTime);
    video.addEventListener("seeked", handleSeeked);
    document.addEventListener("visibilitychange", updatePlayback);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    observer.observe(observerTarget);
    updateAntigravityEffect();

    return () => {
      stopProgressLoop();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      observer.disconnect();
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleMediaUnavailable);
      video.removeEventListener("emptied", handleMediaUnavailable);
      video.removeEventListener("loadedmetadata", reportTime);
      video.removeEventListener("timeupdate", reportTime);
      video.removeEventListener("seeked", handleSeeked);
      document.removeEventListener("visibilitychange", updatePlayback);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      video.pause();
      showNavbar(visibilitySourceId);
    };
  }, [hideNavbar, instanceId, onEnded, onTimeChange, showNavbar, src]);

  return (
    <div
      ref={sectionRef}
      className={cn("relative px-4 py-8", className)}
    >
      <div
        ref={observerTargetRef}
        className="mx-auto w-full"
        style={width ? { maxWidth: `${width}px` } : undefined}
      >
        <div
          ref={outerRef}
          className="w-full overflow-hidden rounded-[clamp(1rem,2.5vw,2rem)] opacity-0"
          style={{ transformOrigin: "center top", willChange: "transform" }}
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#050b16]">
            <video
              ref={setVideoRef}
              className="block h-full w-full object-cover"
              style={{ willChange: "transform" }}
              muted={muted}
              src={src}
              poster={poster}
              preload={preload}
              autoPlay={false}
              controls={false}
              aria-label={description}
              playsInline
            >
              Your browser does not support embedded video.
            </video>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
  },
);

export default AntigravityVideo;
