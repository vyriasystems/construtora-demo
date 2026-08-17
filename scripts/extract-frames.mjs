import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");

const root = process.cwd();
const input = path.join(root, "public", "video", "hero.mp4");
const framesDir = path.join(root, "public", "frames");
const scrubbed = path.join(root, "public", "video", "hero-scrub.mp4");
const framesOnly = process.argv.includes("--frames-only");

function run(args) {
  return new Promise((resolve, reject) => {
    if (!ffmpeg) {
      reject(new Error("ffmpeg-static not found"));
      return;
    }
    const child = spawn(ffmpeg, args, { stdio: "inherit" });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with ${code}`));
    });
  });
}

async function main() {
  await fs.mkdir(framesDir, { recursive: true });
  const existing = await fs.readdir(framesDir);
  await Promise.all(
    existing
      .filter((file) => /\.(webp|jpg|jpeg)$/i.test(file) || file === "manifest.json")
      .map((file) => fs.unlink(path.join(framesDir, file))),
  );

  if (!framesOnly) {
    console.log("Re-encoding video for frame-accurate scrubbing...");
    await run([
      "-y",
      "-i",
      input,
      "-an",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-preset",
      "medium",
      "-crf",
      "20",
      "-g",
      "4",
      "-keyint_min",
      "4",
      "-sc_threshold",
      "0",
      "-movflags",
      "+faststart",
      "-vf",
      "scale='min(1920,iw)':-2",
      scrubbed,
    ]);

    await fs.copyFile(scrubbed, input);
    await fs.unlink(scrubbed);
  }

  console.log("Extracting mobile frame sequence...");
  await run([
    "-y",
    "-i",
    input,
    "-vf",
    "fps=12,scale=720:-2",
    "-c:v",
    "mjpeg",
    "-q:v",
    "7",
    path.join(framesDir, "frame-%03d.jpg"),
  ]);

  const files = (await fs.readdir(framesDir))
    .filter((file) => /\.(webp|jpg|jpeg)$/i.test(file))
    .sort()
    .map((file) => `/frames/${file}?v=12`);

  await fs.writeFile(
    path.join(framesDir, "manifest.json"),
    JSON.stringify({ fps: 12, count: files.length, files }, null, 2),
  );

  console.log(`Wrote ${files.length} frames.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
