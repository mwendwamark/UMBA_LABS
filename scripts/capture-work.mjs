import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright";
import sharp from "sharp";

const [, , ...args] = process.argv;

if (args.length === 0) {
  console.error(
    "Usage: node scripts/capture-work.mjs <slug>=<url> [slug=url ...]",
  );
  process.exit(1);
}

const targets = args.map((arg) => {
  const separator = arg.indexOf("=");

  if (separator < 1 || separator === arg.length - 1) {
    console.error(`Invalid argument: ${arg}. Expected <slug>=<url>.`);
    process.exit(1);
  }

  const slug = arg.slice(0, separator);
  const url = arg.slice(separator + 1);

  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error(`Invalid slug: ${slug}. Use lowercase letters, numbers and hyphens.`);
    process.exit(1);
  }

  try {
    new URL(url);
  } catch {
    console.error(`Invalid URL for ${slug}: ${url}`);
    process.exit(1);
  }

  return { slug, url };
});

const root = process.cwd();
const browser = await chromium.launch();

async function capture(target, viewport, outputName, width, isMobile) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
    isMobile,
  });
  const page = await context.newPage();

  try {
    try {
      await page.goto(target.url, {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
    } catch (error) {
      console.warn(
        `[${target.slug}] networkidle timed out; capturing current page. ${error.message}`,
      );
    }

    await page.waitForTimeout(2_000);
    const buffer = await page.screenshot({ fullPage: false, type: "png" });
    const outputDir = path.join(root, "public", "work", target.slug);
    const outputPath = path.join(outputDir, `${outputName}.webp`);

    await mkdir(outputDir, { recursive: true });
    await sharp(buffer).resize({ width }).webp({ quality: 80 }).toFile(outputPath);

    const { size } = await stat(outputPath);
    const kilobytes = size / 1024;
    console.log(
      `${path.relative(root, outputPath)}: ${kilobytes.toFixed(1)} KB`,
    );

    if (kilobytes > 150) {
      console.warn(
        `WARNING: ${path.relative(root, outputPath)} is above 150 KB.`,
      );
    }
  } finally {
    await context.close();
  }
}

try {
  for (const target of targets) {
    console.log(`Capturing ${target.slug} from ${target.url}`);
    await capture(target, { width: 1440, height: 900 }, "desktop", 1600, false);
    await capture(target, { width: 390, height: 844 }, "mobile", 780, true);
  }
} finally {
  await browser.close();
}
