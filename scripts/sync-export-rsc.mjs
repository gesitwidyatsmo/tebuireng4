import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("out");

/**
 * Menyalin payload RSC bersarang pada static export Next.js 16
 * (mis. `out/profil/__next.profil/__PAGE__.txt`) ke format datar bertitik
 * (`out/profil/__next.profil.__PAGE__.txt`) agar prefetch router tidak 404
 * di hosting statis.
 */
function walkAndSync(dir) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      const parentDir = dir;
      const prefixSegments = [entry.name];
      syncNestedTxt(fullPath, parentDir, prefixSegments);
    } else {
      walkAndSync(fullPath);
    }
  }
}

function syncNestedTxt(currentDir, targetDir, segments) {
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      syncNestedTxt(fullPath, targetDir, [...segments, entry.name]);
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      const flatName = [...segments, entry.name].join(".");
      const destPath = path.join(targetDir, flatName);
      if (!fs.existsSync(destPath)) {
        fs.copyFileSync(fullPath, destPath);
      }
    }
  }
}

walkAndSync(OUT_DIR);
