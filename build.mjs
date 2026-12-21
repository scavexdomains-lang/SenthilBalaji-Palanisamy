import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "dist");

const STATIC_FILES = [
  "index.html",
  "senthilbalaji-palanisamy.html",
  "p-senthilbalaji.html",
  "about-senthilbalaji.html",
  "founder.html",
  "ceo.html",
  "founder-and-ceo.html",
  "scavex-owner.html",
  "naval-architect.html",
  "vedic-astrologer.html",
  "entrepreneur-profile.html",
  "leadership-philosophy.html",
  "business-vision.html",
  "corporate-leadership.html",
  "innovation-enterprise.html",
  "professional-principles.html",
  "career-milestones.html",
  "scavex-association.html",
  "media-profile.html",
  "contact-senthilbalaji.html",
  "sitemap.xml",
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
  ".nojekyll",
];

const STATIC_DIRS = ["assets", ".well-known"];

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function build() {
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });

  for (const file of STATIC_FILES) {
    await fs.copyFile(path.join(__dirname, file), path.join(DIST, file));
  }

  for (const dir of STATIC_DIRS) {
    await copyDir(path.join(__dirname, dir), path.join(DIST, dir));
  }

  // Verify critical CSS & JS exist in dist
  const cssStat = await fs.stat(path.join(DIST, "assets/css/styles.css"));
  const jsStat = await fs.stat(path.join(DIST, "assets/js/main.js"));
  if (!cssStat.size || !jsStat.size) {
    throw new Error("Build verification failed: CSS or JS bundle is empty.");
  }

  console.log(
    `Built static dist/ (${STATIC_FILES.length} root files + ${STATIC_DIRS.join(", ")}); styles.css=${cssStat.size}B`
  );
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
