import "server-only";

import { readdir } from "node:fs/promises";
import path from "node:path";

import type { JourneyFrame } from "./types";

const FRAME_PATTERN = /^frame_(\d+)\.(?:jpe?g|png|webp)$/i;

export async function discoverJourneyFrames(): Promise<JourneyFrame[]> {
  const journeyDirectory = path.join(process.cwd(), "public", "journey");
  const files = await readdir(journeyDirectory, { withFileTypes: true });

  const frames = files
    .filter((file) => file.isFile())
    .map((file) => {
      const match = file.name.match(FRAME_PATTERN);
      if (!match) return null;

      return {
        index: Number(match[1]),
        src: `/journey/${encodeURIComponent(file.name)}`,
      };
    })
    .filter((frame): frame is JourneyFrame => frame !== null)
    .sort((a, b) => a.index - b.index);

  if (frames.length === 0) {
    throw new Error("No journey frames were found in public/journey.");
  }

  return frames;
}
