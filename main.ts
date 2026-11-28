// Hearth & Ledger — entry program for make.fun (Node 22, standard library only).
// The site itself is the static app/ folder beside this file. This program hands
// it in: it copies app/ and screenshots/ into the output directory and writes
// dossier.json there with the kit's vendored buildDossier, unchanged, so the
// scorer's own rebuild matches byte for byte.
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsSource = join(rootDir, 'screenshots');
if (existsSync(shotsSource)) {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`Hearth & Ledger handed in: dossier.json (${dossier.length} bytes) written to ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
