export type JourneyFrame = {
  index: number;
  src: string;
};

export type TextAlignment = "left" | "center" | "right";
export type TextPosition =
  | "center-left"
  | "center-right"
  | "upper-left"
  | "lower-left"
  | "upper-right"
  | "lower-right"
  | "center";
export type ScrimDirection = "left" | "right" | "center" | "none";
export type AccentStyle = "line" | "carpet" | "passport" | "none";

export type ChapterTiming = {
  enterStart: number;
  enterEnd: number;
  exitStart: number;
  exitEnd: number;
};

export type JourneyChapter = {
  id: string;
  startFrame: number;
  endFrame: number;
  title?: string;
  subtitle?: string | string[];
  alignment: TextAlignment;
  textPosition: TextPosition;
  scrimDirection: ScrimDirection;
  accentStyle: AccentStyle;
  timing?: ChapterTiming;
  finalChapter?: boolean;
  emblemReveal?: {
    startFrame: number;
    endFrame: number;
  };
};
