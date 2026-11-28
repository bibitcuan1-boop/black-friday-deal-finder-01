// DealScout hand-in for black-friday-deal-finder-01 (Node 22, standard library only).
//
// The finder itself is plain static files under app/ — index.html, one
// stylesheet, and small ES modules that hold the deals and paint the cards.
// This program only hands those files in: it copies app/ and screenshots/
// next to this file into the output directory and writes dossier.json there,
// the summary the judge reads, built with the kit's vendored library.
// vendor/makefun-frontend.ts stays exactly as the kit shipped it; the scorer
// rebuilds the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The caps the sealed scorer enforces on /output. Only text_max_bytes shapes
// the dossier's bytes; the rest refuse an entry the scorer would refuse.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
};

function repoRoot() {
  return fileURLToPath(new URL(".", import.meta.url));
}

function outputDir() {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function requireDir(path, what) {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`missing ${what}: ${path}`);
  }
}

function copySite(root, out) {
  const appDir = join(root, "app");
  const shotsDir = join(root, "screenshots");
  requireDir(appDir, "app/ directory");
  mkdirSync(out, { recursive: true });
  cpSync(appDir, join(out, "app"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(out, "screenshots"), { recursive: true });
  }
}

function writeDossier(out) {
  const dossier = buildDossier(out, DOSSIER_CAPS);
  writeFileSync(join(out, "dossier.json"), dossier);
  return dossier.length;
}

function main() {
  const root = repoRoot();
  const out = outputDir();
  copySite(root, out);
  const dossierBytes = writeDossier(out);
  console.log(`DealScout hand-in ready in ${out} (dossier.json ${dossierBytes} bytes)`);
}

main();
