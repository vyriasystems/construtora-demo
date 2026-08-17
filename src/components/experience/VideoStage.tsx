"use client";

import { forwardRef, useEffect, useRef } from "react";

type VideoStageProps = {
  src?: string;
};

export const VideoStage = forwardRef<HTMLDivElement, VideoStageProps>(function VideoStage(
  { src = "/video/hero.mp4?v=0817-1" },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.controls = false;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");
    video.disablePictureInPicture = true;
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <video
        ref={videoRef}
        data-scrub-video
        className="immersive-video absolute inset-0 h-full w-full object-cover"
        src={src}
        muted
        playsInline
        preload="auto"
        loop={false}
        controls={false}
        disablePictureInPicture
      />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="absolute inset-0 bg-veil-warm" />
      <div className="absolute inset-0 bg-veil-video" />
    </div>
  );
});
