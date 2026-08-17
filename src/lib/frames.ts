export type FrameManifest = {
  files: string[];
  fps?: number;
};

export type FrameSource = HTMLImageElement | ImageBitmap;

export async function loadFrameManifest(): Promise<string[]> {
  const response = await fetch("/frames/manifest.json", { cache: "force-cache" });
  if (!response.ok) return [];
  const manifest = (await response.json()) as FrameManifest;
  return (manifest.files ?? []).map((src) =>
    src.includes("?") ? src : `${src}?v=12`,
  );
}

async function decodeFrame(src: string, useBitmap: boolean): Promise<FrameSource | null> {
  try {
    if (useBitmap && typeof createImageBitmap === "function") {
      const response = await fetch(src, { cache: "force-cache" });
      if (!response.ok) return null;
      const blob = await response.blob();
      try {
        return await createImageBitmap(blob);
      } catch {
        // fall through
      }
    }

    const image = new Image();
    image.decoding = "async";
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error(src));
      image.src = src;
    });
    if (typeof image.decode === "function") {
      await image.decode().catch(() => undefined);
    }
    return image;
  } catch {
    return null;
  }
}

export async function loadFramesProgressive(
  files: string[],
  onFrame: (index: number, frame: FrameSource, loaded: number) => void,
  concurrency = 3,
  useBitmap = false,
): Promise<void> {
  let cursor = 0;
  let loaded = 0;

  async function worker() {
    while (cursor < files.length) {
      const index = cursor;
      cursor += 1;
      const frame = await decodeFrame(files[index], useBitmap);
      if (frame) {
        loaded += 1;
        onFrame(index, frame, loaded);
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, files.length) }, () => worker());
  await Promise.all(workers);
}

export function nearestFrame(frames: Array<FrameSource | undefined>, index: number) {
  if (frames[index]) return frames[index];
  for (let distance = 1; distance < frames.length; distance += 1) {
    const next = frames[index + distance];
    if (next) return next;
    const prev = frames[index - distance];
    if (prev) return prev;
  }
  return undefined;
}

export function coverDraw(
  ctx: CanvasRenderingContext2D,
  image: FrameSource,
  width: number,
  height: number,
) {
  const imageWidth = "width" in image ? image.width : 0;
  const imageHeight = "height" in image ? image.height : 0;
  if (!imageWidth || !imageHeight) return;

  const imageRatio = imageWidth / imageHeight;
  const canvasRatio = width / height;
  let dw = width;
  let dh = height;
  let dx = 0;
  let dy = 0;
  if (imageRatio > canvasRatio) {
    dw = height * imageRatio;
    dx = (width - dw) / 2;
  } else {
    dh = width / imageRatio;
    dy = (height - dh) / 2;
  }
  ctx.drawImage(image, dx, dy, dw, dh);
}
