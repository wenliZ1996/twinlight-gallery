// Twinlight Gallery hand-in program.
//
// Copies the playable game and its screenshots from this repository into
// the output directory, then writes the dossier the judge reads, using
// the kit's own library so the gate can rebuild it byte for byte.
// MAKEFUN_OUTPUT_DIR stands in for /output when running locally.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps this competition grades with: 160 KiB of source text in the
// dossier, at most four screenshots of at most 256 KiB each.
const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
};

function requireDir(name: string): string {
  const path = join(here, name);
  if (!existsSync(path)) {
    throw new Error(`Twinlight Gallery hand-in: ${name}/ is missing from the repository`);
  }
  return path;
}

function main(): void {
  const gameDir = requireDir('game');
  const shotsDir = requireDir('screenshots');
  const shots = readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`Twinlight Gallery hand-in: expected 3 or 4 screenshots, found ${shots.length}`);
  }
  mkdirSync(out, { recursive: true });
  cpSync(gameDir, join(out, 'game'), { recursive: true });
  cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Twinlight Gallery: game, ${shots.length} screenshots and dossier written to ${out}`);
}

try {
  main();
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Twinlight Gallery hand-in: dossier refused (${error.limit}): ${error.message}`);
  } else {
    console.error(error instanceof Error ? error.message : String(error));
  }
  process.exitCode = 1;
}
