const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const REDUIRE = process.argv.includes("--reduire");
const QUALITY = 80;
const MAX_WIDTH = 2000;
const INPUT_DIR = path.resolve("src-images");
const OUTPUT_DIR = path.resolve("documentation", "medias");

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const COPY_EXTENSIONS = new Set([".svg", ".gif"]);

function formatKo(bytes) {
  return `${Math.round(bytes / 1024)} Ko`;
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

function isSprite(filePath) {
  return path.basename(filePath).toLowerCase().includes("sprite");
}

async function optimizeToWebp(source, destination, reduce) {
  const sourceMeta = await fs.stat(source);
  const info = await sharp(source).metadata();

  let pipeline = sharp(source, { failOn: "none" });

  if (reduce && !isSprite(source) && info.width && info.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  await ensureDir(destination);
  await pipeline.webp({ quality: QUALITY }).toFile(destination);

  const destinationMeta = await fs.stat(destination);
  return {
    before: sourceMeta.size,
    after: destinationMeta.size,
  };
}

async function copyAsIs(source, destination) {
  const sourceMeta = await fs.stat(source);
  await ensureDir(destination);
  await fs.copyFile(source, destination);
  const destinationMeta = await fs.stat(destination);
  return {
    before: sourceMeta.size,
    after: destinationMeta.size,
  };
}

async function main() {
  if (!(await exists(INPUT_DIR))) {
    console.error("ERREUR: dossier src-images/ introuvable a la racine du projet.");
    process.exit(1);
  }

  const files = await listFiles(INPUT_DIR);
  let totalBefore = 0;
  let totalAfter = 0;
  let processed = 0;

  for (const source of files) {
    const ext = path.extname(source).toLowerCase();
    const relative = path.relative(INPUT_DIR, source);

    if (!IMAGE_EXTENSIONS.has(ext) && !COPY_EXTENSIONS.has(ext)) {
      continue;
    }

    let destinationRelative = relative;
    if (IMAGE_EXTENSIONS.has(ext)) {
      destinationRelative = relative.replace(/\.[^.]+$/, ".webp");
    }

    const destination = path.join(OUTPUT_DIR, destinationRelative);

    try {
      let result;
      if (IMAGE_EXTENSIONS.has(ext)) {
        result = await optimizeToWebp(source, destination, REDUIRE);
        console.log(
          `optimise   ${destinationRelative} ${formatKo(result.before)} -> ${formatKo(result.after)}`
        );
      } else {
        result = await copyAsIs(source, destination);
        console.log(
          `copie      ${destinationRelative} ${formatKo(result.before)} -> ${formatKo(result.after)}`
        );
      }

      totalBefore += result.before;
      totalAfter += result.after;
      processed += 1;
    } catch (error) {
      console.error(`ERREUR    ${relative} -> ${error.message}`);
    }
  }

  console.log("\nResume:");
  console.log(`- Fichiers traites: ${processed}`);
  console.log(`- Avant: ${formatKo(totalBefore)}`);
  console.log(`- Apres: ${formatKo(totalAfter)}`);
  console.log(`- Gain: ${formatKo(totalBefore - totalAfter)}`);
  console.log(`- Mode: ${REDUIRE ? "images-reduire" : "images"}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
