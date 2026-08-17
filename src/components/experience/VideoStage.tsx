"use client";

import { forwardRef } from "react";

type VideoStageProps = {
  mode: "video" | "canvas";
};

export const VideoStage = forwardRef<HTMLDivElement, VideoStageProps>(function VideoStage(
  { mode },
  ref,
) {
  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <video
        data-scrub-video
        className={`absolute inset-0 h-full w-full object-cover ${mode === "video" ? "opacity-100" : "opacity-0"}`}
        src="/video/hero.mp4?v=0817-1"
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
      />
      <canvas
        data-scrub-canvas
        className={`absolute inset-0 h-full w-full object-cover ${mode === "canvas" ? "opacity-100" : "opacity-0"}`}
      />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="absolute inset-0 bg-veil-warm" />
      <div className="absolute inset-0 bg-veil-video" />
    </div>
  );
});
