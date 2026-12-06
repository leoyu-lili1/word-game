// Word Avalanche — hand-in program.
//
// Copies the playable game (game/) and its screenshots (screenshots/) into the
// output directory, then asks make.fun's dossier library to describe that
// directory and writes the description to dossier.json. The grader rebuilds
// the same dossier from the same files and compares the two byte for byte, so
// this program does nothing clever: copy, describe, write.
//
// Run it with node main.ts. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output.

import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildDossier } from "./vendor/makefun-game.ts";

// The folder this file lives in is the repository root: the game and the
// screenshots sit beside it.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// Where the hand-in goes: the grader's /output, or a stand-in named by the
// environment when running the program by hand.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps the bounty's gate scores the dossier with.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// Copy a directory tree, files and folders alike, into a fresh destination.
function mirrorTree(sourceDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  for (const entry of readdirSync(sourceDir, { withFileTypes: true })) {
    const from = join(sourceDir, entry.name);
    const to = join(targetDir, entry.name);
    if (entry.isDirectory()) {
      mirrorTree(from, to);
    } else {
      copyFileSync(from, to);
    }
  }
}

for (const folder of ["game", "screenshots"]) {
  mirrorTree(join(repoRoot, folder), join(outDir, folder));
}

writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, dossierCaps));
console.log(`hand-in written to ${outDir}`);
