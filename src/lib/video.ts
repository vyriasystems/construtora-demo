export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function readScrollProgress() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return clamp(window.scrollY / max, 0, 1);
}

export function bindInlineVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.controls = false;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "true");
  video.setAttribute("webkit-playsinline", "true");
}

export function unlockVideo(video: HTMLVideoElement) {
  video.muted = true;
  return video.play().catch(() => undefined);
}
