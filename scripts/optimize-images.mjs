import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const imagesDir = path.join(process.cwd(), "public", "images");

/** @type {{ input: string; output: string; maxWidth?: number; quality?: number }[]} */
const jobs = [
  { input: "LogoSilownia.jpg", output: "LogoSilownia.webp", maxWidth: 800, quality: 88 },
  {
    input: "SilowniaInside.jpg",
    output: "SilowniaInside.webp",
    maxWidth: 1920,
    quality: 82,
  },
  { input: "ławka.jpg", output: "lawka.webp", maxWidth: 800, quality: 72 },
  { input: "cennik.jpg", output: "cennik.webp", maxWidth: 1200, quality: 82 },
];

for (const job of jobs) {
  const inputPath = path.join(imagesDir, job.input);
  const outputPath = path.join(imagesDir, job.output);

  let pipeline = sharp(inputPath);
  if (job.maxWidth) {
    pipeline = pipeline.resize({
      width: job.maxWidth,
      withoutEnlargement: true,
    });
  }

  await pipeline.webp({ quality: job.quality ?? 82 }).toFile(outputPath);

  const [inputStat, outputStat] = await Promise.all([
    fs.stat(inputPath),
    fs.stat(outputPath),
  ]);

  console.log(
    `${job.input} → ${job.output}: ${Math.round(inputStat.size / 1024)}KB → ${Math.round(outputStat.size / 1024)}KB`,
  );
}
